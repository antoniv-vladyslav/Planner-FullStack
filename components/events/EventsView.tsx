"use client";

import { useMemo } from "react";
import { useUIStore } from "@/lib/store/ui-store";
import type { EventDTO } from "@/lib/events/types";
import EventsToolbar from "./EventsToolbar";
import CalendarView from "./CalendarView";
import EventList from "./EventList";
import EventFormDialog from "./EventFormDialog";
import DeleteDialog from "./DeleteDialog";

export default function EventsView({ events }: { events: EventDTO[] }) {
  const view = useUIStore((s) => s.view);
  const search = useUIStore((s) => s.search);
  const importance = useUIStore((s) => s.importance);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((event) => {
      if (importance !== "ALL" && event.importance !== importance) return false;
      if (q) {
        const haystack = `${event.title} ${event.description ?? ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [events, search, importance]);

  return (
    <>
      <EventsToolbar />
      {view === "calendar" ? (
        <CalendarView events={filtered} />
      ) : (
        <EventList events={filtered} />
      )}
      <EventFormDialog />
      <DeleteDialog />
    </>
  );
}
