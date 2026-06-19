"use client";

import { useFormatter, useTranslations } from "next-intl";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useUIStore } from "@/lib/store/ui-store";
import type { EventDTO } from "@/lib/events/types";
import ImportanceChip from "./ImportanceChip";

export default function EventCard({ event }: { event: EventDTO }) {
  const t = useTranslations("events");
  const format = useFormatter();
  const openEdit = useUIStore((s) => s.openEdit);
  const requestDelete = useUIStore((s) => s.requestDelete);

  return (
    <Paper variant="outlined" sx={{ p: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", mb: 0.5, flexWrap: "wrap" }}
          >
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
              {event.title}
            </Typography>
            <ImportanceChip importance={event.importance} />
          </Stack>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {format.dateTime(new Date(event.startsAt), {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </Typography>
          {event.description && (
            <Typography variant="body2" sx={{ mt: 1, whiteSpace: "pre-wrap" }}>
              {event.description}
            </Typography>
          )}
        </Box>
        <IconButton size="small" aria-label={t("edit")} onClick={() => openEdit(event)}>
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton
          size="small"
          color="error"
          aria-label={t("delete")}
          onClick={() => requestDelete(event)}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Stack>
    </Paper>
  );
}
