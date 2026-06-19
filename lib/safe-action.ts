import "server-only";
import { createSafeActionClient } from "next-safe-action";
import { requireUser } from "@/lib/auth/dal";

export const actionClient = createSafeActionClient();

export const authActionClient = actionClient.use(async ({ next }) => {
  const { userId } = await requireUser();
  return next({ ctx: { userId } });
});
