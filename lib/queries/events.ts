import "server-only";
import { prisma } from "@/lib/db/prisma";
import { requireUser } from "@/lib/auth/dal";
import type { EventDTO } from "@/lib/events/types";

export async function getEvents(): Promise<EventDTO[]> {
  const { userId } = await requireUser();
  const events = await prisma.event.findMany({
    where: { userId, deletedAt: null },
    orderBy: { startsAt: "asc" },
    take: 1000,
  });

  return events.map((event) => ({
    id: event.id,
    title: event.title,
    description: event.description,
    startsAt: event.startsAt.toISOString(),
    importance: event.importance,
    version: event.version,
  }));
}
