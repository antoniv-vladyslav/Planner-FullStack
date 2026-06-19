"use client";

import Chip from "@mui/material/Chip";
import { useTranslations } from "next-intl";
import type { Importance } from "@/lib/events/types";
import { importanceColor } from "./importance";

export default function ImportanceChip({
  importance,
  size = "small",
}: {
  importance: Importance;
  size?: "small" | "medium";
}) {
  const t = useTranslations("events.importance");

  return (
    <Chip
      label={t(importance)}
      color={importanceColor[importance]}
      size={size}
      variant={importance === "NORMAL" ? "outlined" : "filled"}
    />
  );
}
