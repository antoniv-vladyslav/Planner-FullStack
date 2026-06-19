"use server";

import { revalidatePath } from "next/cache";
import { authActionClient } from "@/lib/safe-action";
import { prisma } from "@/lib/db/prisma";
import { rateLimit } from "@/lib/rate-limit";
import {
  eventInputSchema,
  eventUpdateSchema,
  eventIdSchema,
} from "@/lib/validation/event.schema";

export const createEvent = authActionClient
  .inputSchema(eventInputSchema)
  .action(async ({ parsedInput, ctx }) => {
    if (!rateLimit(`event:create:${ctx.userId}`, 60, 60 * 1000).ok) {
      return { ok: false as const, error: "rateLimited" as const };
    }
    await prisma.event.create({
      data: {
        title: parsedInput.title,
        description: parsedInput.description || null,
        startsAt: parsedInput.startsAt,
        importance: parsedInput.importance,
        userId: ctx.userId,
      },
    });
    revalidatePath("/calendar");
    return { ok: true as const };
  });

export const updateEvent = authActionClient
  .inputSchema(eventUpdateSchema)
  .action(async ({ parsedInput, ctx }) => {
    const { id, version, ...data } = parsedInput;
    const result = await prisma.event.updateMany({
      where: { id, userId: ctx.userId, version, deletedAt: null },
      data: {
        title: data.title,
        description: data.description || null,
        startsAt: data.startsAt,
        importance: data.importance,
        version: { increment: 1 },
      },
    });
    if (result.count === 0) return { ok: false as const, error: "conflict" as const };
    revalidatePath("/calendar");
    return { ok: true as const };
  });

export const deleteEvent = authActionClient
  .inputSchema(eventIdSchema)
  .action(async ({ parsedInput, ctx }) => {
    await prisma.event.updateMany({
      where: { id: parsedInput.id, userId: ctx.userId, deletedAt: null },
      data: { deletedAt: new Date() },
    });
    revalidatePath("/calendar");
    return { ok: true as const };
  });

export const restoreEvent = authActionClient
  .inputSchema(eventIdSchema)
  .action(async ({ parsedInput, ctx }) => {
    await prisma.event.updateMany({
      where: { id: parsedInput.id, userId: ctx.userId },
      data: { deletedAt: null },
    });
    revalidatePath("/calendar");
    return { ok: true as const };
  });
