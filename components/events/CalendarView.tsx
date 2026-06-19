"use client";

import { useMemo, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AddIcon from "@mui/icons-material/Add";
import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { useUIStore } from "@/lib/store/ui-store";
import type { EventDTO } from "@/lib/events/types";
import EventCard from "./EventCard";

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function CalendarView({ events }: { events: EventDTO[] }) {
  const t = useTranslations("events");
  const format = useFormatter();
  const openCreate = useUIStore((s) => s.openCreate);
  const [selected, setSelected] = useState<Date>(() => new Date());

  const dayEvents = useMemo(
    () => events.filter((e) => isSameDay(new Date(e.startsAt), selected)),
    [events, selected],
  );

  return (
    <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
      <Paper variant="outlined" sx={{ alignSelf: "flex-start" }}>
        <DateCalendar
          value={selected}
          onChange={(value) => value && setSelected(value)}
        />
      </Paper>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Stack
          direction="row"
          sx={{ alignItems: "center", justifyContent: "space-between", mb: 2 }}
        >
          <Typography variant="h6">
            {format.dateTime(selected, { dateStyle: "full" })}
          </Typography>
          <Button
            startIcon={<AddIcon />}
            onClick={() => openCreate(selected.toISOString())}
          >
            {t("add")}
          </Button>
        </Stack>
        {dayEvents.length === 0 ? (
          <Typography sx={{ color: "text.secondary" }}>
            {t("noEventsThisDay")}
          </Typography>
        ) : (
          <Stack spacing={1.5}>
            {dayEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </Stack>
        )}
      </Box>
    </Stack>
  );
}
