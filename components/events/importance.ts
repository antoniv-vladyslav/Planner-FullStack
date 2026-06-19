import type { Importance } from "@/lib/events/types";

export const importanceColor: Record<Importance, "default" | "warning" | "error"> = {
  NORMAL: "default",
  IMPORTANT: "warning",
  CRITICAL: "error",
};
