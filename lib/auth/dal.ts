import "server-only";
import { cache } from "react";
import { auth } from "./auth";
import { verifyAccessToken } from "./tokens";

export const verifySession = cache(async () => {
  const session = await auth();
  if (!session?.user?.id || session.error) return null;
  if (!session.accessToken) return null;

  const payload = await verifyAccessToken(session.accessToken);
  if (!payload || payload.sub !== session.user.id) return null;

  return {
    userId: session.user.id,
    email: session.user.email ?? null,
    name: session.user.name ?? null,
  };
});

export async function requireUser() {
  const session = await verifySession();
  if (!session) throw new Error("UNAUTHORIZED");
  return session;
}
