"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import Button from "@mui/material/Button";
import { setLocale } from "@/lib/actions/locale";
import type { Locale } from "@/i18n/config";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const [pending, startTransition] = useTransition();
  const next: Locale = locale === "uk" ? "en" : "uk";

  return (
    <Button
      color="inherit"
      size="small"
      disabled={pending}
      onClick={() => startTransition(() => setLocale(next))}
    >
      {locale === "uk" ? "EN" : "UA"}
    </Button>
  );
}
