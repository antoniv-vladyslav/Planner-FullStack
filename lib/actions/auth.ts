"use server";

import { headers } from "next/headers";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/lib/auth/auth";
import { prisma } from "@/lib/db/prisma";
import { hashPassword } from "@/lib/auth/password";
import { rateLimit } from "@/lib/rate-limit";
import {
  loginSchema,
  registerSchema,
  type LoginInput,
  type RegisterInput,
} from "@/lib/validation/auth.schema";

type ActionResult = { error: string } | void;

const FIFTEEN_MIN = 15 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;

async function clientIp() {
  const store = await headers();
  return store.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function loginAction(input: LoginInput): Promise<ActionResult> {
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { error: "invalidCredentials" };

  const ip = await clientIp();
  if (!rateLimit(`login:${ip}`, 5, FIFTEEN_MIN).ok) {
    return { error: "tooManyAttempts" };
  }

  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/calendar" });
  } catch (error) {
    if (error instanceof AuthError) return { error: "invalidCredentials" };
    throw error;
  }
}

export async function registerAction(input: RegisterInput): Promise<ActionResult> {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) return { error: "invalidData" };

  const ip = await clientIp();
  if (!rateLimit(`register:${ip}`, 5, ONE_HOUR).ok) {
    return { error: "tooManyAttempts" };
  }

  const { name, email, password } = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return { error: "emailTaken" };

  const passwordHash = await hashPassword(password);
  await prisma.user.create({ data: { name, email, passwordHash } });

  try {
    await signIn("credentials", { email, password, redirectTo: "/calendar" });
  } catch (error) {
    if (error instanceof AuthError) return { error: "invalidCredentials" };
    throw error;
  }
}

export async function signInWithGoogle() {
  await signIn("google", { redirectTo: "/calendar" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}
