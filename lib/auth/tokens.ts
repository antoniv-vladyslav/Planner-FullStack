import "server-only";
import { createHmac, randomBytes, randomUUID } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";

const accessSecret = new TextEncoder().encode(env.ACCESS_TOKEN_SECRET);

function parseDurationMs(value: string, fallback: number): number {
  const match = value.match(/^(\d+)([smhd])$/);
  if (!match) return fallback;
  const amount = Number(match[1]);
  const unit = match[2];
  const multiplier =
    unit === "s" ? 1000 : unit === "m" ? 60_000 : unit === "h" ? 3_600_000 : 86_400_000;
  return amount * multiplier;
}

const ACCESS_TTL_MS = parseDurationMs(env.ACCESS_TOKEN_TTL, 15 * 60 * 1000);
const REFRESH_TTL_MS = parseDurationMs(env.REFRESH_TOKEN_TTL, 7 * 24 * 60 * 60 * 1000);

export type AccessPayload = { sub: string; email?: string; exp: number };

export async function signAccessToken(userId: string, email?: string) {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + Math.floor(ACCESS_TTL_MS / 1000);
  const token = await new SignJWT({ email })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuedAt(now)
    .setExpirationTime(exp)
    .sign(accessSecret);
  return { token, expiresAt: exp * 1000 };
}

export async function verifyAccessToken(token: string): Promise<AccessPayload | null> {
  try {
    const { payload } = await jwtVerify(token, accessSecret, { algorithms: ["HS256"] });
    return payload as AccessPayload;
  } catch {
    return null;
  }
}

function hashToken(raw: string) {
  return createHmac("sha256", env.REFRESH_TOKEN_SECRET).update(raw).digest("hex");
}

export async function issueRefreshToken(userId: string, family?: string) {
  const raw = randomBytes(48).toString("base64url");
  const fam = family ?? randomUUID();
  const expiresAt = new Date(Date.now() + REFRESH_TTL_MS);
  await prisma.refreshToken.create({
    data: { userId, tokenHash: hashToken(raw), family: fam, expiresAt },
  });
  await prisma.refreshToken.deleteMany({
    where: { userId, expiresAt: { lt: new Date() } },
  });
  return { raw, family: fam, expiresAt };
}

type RotateResult =
  | { error: "invalid" | "reuse" | "expired" }
  | { userId: string; refresh: Awaited<ReturnType<typeof issueRefreshToken>> };

export async function rotateRefreshToken(raw: string): Promise<RotateResult> {
  const tokenHash = hashToken(raw);
  const existing = await prisma.refreshToken.findUnique({ where: { tokenHash } });
  if (!existing) return { error: "invalid" };

  if (existing.revokedAt) {
    await prisma.refreshToken.updateMany({
      where: { family: existing.family, revokedAt: null },
      data: { revokedAt: new Date() },
    });
    return { error: "reuse" };
  }

  if (existing.expiresAt < new Date()) return { error: "expired" };

  await prisma.refreshToken.update({
    where: { tokenHash },
    data: { revokedAt: new Date() },
  });
  const refresh = await issueRefreshToken(existing.userId, existing.family);
  return { userId: existing.userId, refresh };
}

export async function revokeUserTokens(userId: string) {
  await prisma.refreshToken.updateMany({
    where: { userId, revokedAt: null },
    data: { revokedAt: new Date() },
  });
}
