import "server-only";
import { headers } from "next/headers";

export async function clientIp() {
  try {
    if (process.env.TRUST_PROXY === "true") {
      const forwarded = (await headers()).get("x-forwarded-for");
      if (forwarded) return forwarded.split(",")[0]!.trim();
    }
  } catch {
    // headers() is unavailable outside a request scope
  }
  return "shared";
}
