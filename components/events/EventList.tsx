"use client";

import { useTranslations } from "next-intl";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import EventBusyIcon from "@mui/icons-material/EventBusy";
import type { EventDTO } from "@/lib/events/types";
import EventCard from "./EventCard";

export default function EventList({ events }: { events: EventDTO[] }) {
  const t = useTranslations("events");

  if (events.length === 0) {
    return (
      <Box sx={{ textAlign: "center", color: "text.secondary", py: 8 }}>
        <EventBusyIcon sx={{ fontSize: 48, opacity: 0.5 }} />
        <Typography sx={{ mt: 1 }}>{t("empty")}</Typography>
      </Box>
    );
  }

  return (
    <Stack spacing={1.5}>
      {events.map((event) => (
        <EventCard key={event.id} event={event} />
      ))}
    </Stack>
  );
}
