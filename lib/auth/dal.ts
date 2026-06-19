import "server-only";
import { cache } from "react";
import { auth } from "./auth";

export const verifySession = cache(async () => {
  const session = await auth();
  if (!session?.user?.id || session.error) return null;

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
