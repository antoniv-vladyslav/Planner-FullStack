import { z } from "zod";
import { IMPORTANCE_VALUES } from "@/lib/events/types";

export const eventInputSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().trim().max(2000).optional(),
  startsAt: z.date().min(new Date("2000-01-01")).max(new Date("2100-12-31")),
  importance: z.enum(IMPORTANCE_VALUES),
});

export const eventUpdateSchema = eventInputSchema.extend({
  id: z.string().min(1),
  version: z.number().int().nonnegative(),
});

export const eventIdSchema = z.object({ id: z.string().min(1) });

export type EventInput = z.infer<typeof eventInputSchema>;
export type EventUpdateInput = z.infer<typeof eventUpdateSchema>;
