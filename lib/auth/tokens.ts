import "server-only";
import { createHash, randomBytes, randomUUID } from "crypto";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/db/prisma";
import { env } from "@/lib/env";

const accessSecret = new TextEncoder().encode(env.ACCESS_TOKEN_SECRET);

const ACCESS_TTL_SECONDS = 15 * 60;
const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export type AccessPayload = { sub: string; email?: string; exp: number };

export async function signAccessToken(userId: string, email?: string) {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + ACCESS_TTL_SECONDS;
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
  return createHash("sha256").update(raw).digest("hex");
}

export async function issueRefreshToken(userId: string, family?: string) {
  const raw = randomBytes(48).toString("base64url");
  const fam = family ?? randomUUID();
  const expiresAt = new Date(Date.now() + REFRESH_TTL_MS);
  await prisma.refreshToken.create({
    data: { userId, tokenHash: hashToken(raw), family: fam, expiresAt },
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
