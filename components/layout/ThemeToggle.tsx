"use client";

import { useEffect, useState } from "react";
import { useColorScheme } from "@mui/material/styles";
import { useTranslations } from "next-intl";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

export default function ThemeToggle() {
  const t = useTranslations("common");
  const { mode, systemMode, setMode } = useColorScheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const resolved = mode === "system" ? systemMode : mode;

  return (
    <Tooltip title={t("theme")}>
      <IconButton
        color="inherit"
        aria-label={t("theme")}
        onClick={() => setMode(resolved === "dark" ? "light" : "dark")}
      >
        {mounted && resolved === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}
