"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Stack spacing={2} sx={{ alignItems: "center", py: 8, textAlign: "center" }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        {t("title")}
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>{t("description")}</Typography>
      <Button variant="contained" onClick={reset}>
        {t("retry")}
      </Button>
    </Stack>
  );
}
