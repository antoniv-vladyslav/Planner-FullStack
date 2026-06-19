"use client";

import { useTranslations } from "next-intl";
import Stack from "@mui/material/Stack";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import ViewListIcon from "@mui/icons-material/ViewList";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import { useUIStore, type ImportanceFilter } from "@/lib/store/ui-store";
import { IMPORTANCE_VALUES } from "@/lib/events/types";

export default function EventsToolbar() {
  const t = useTranslations("events");
  const tImp = useTranslations("events.importance");
  const view = useUIStore((s) => s.view);
  const setView = useUIStore((s) => s.setView);
  const search = useUIStore((s) => s.search);
  const setSearch = useUIStore((s) => s.setSearch);
  const importance = useUIStore((s) => s.importance);
  const setImportance = useUIStore((s) => s.setImportance);
  const openCreate = useUIStore((s) => s.openCreate);

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={1.5}
      sx={{ alignItems: { sm: "center" }, mb: 3 }}
    >
      <ToggleButtonGroup
        value={view}
        exclusive
        size="small"
        onChange={(_, value) => value && setView(value)}
      >
        <ToggleButton value="calendar" aria-label={t("view")}>
          <CalendarMonthIcon fontSize="small" />
        </ToggleButton>
        <ToggleButton value="list" aria-label={t("view")}>
          <ViewListIcon fontSize="small" />
        </ToggleButton>
      </ToggleButtonGroup>

      <TextField
        select
        size="small"
        label={t("filter")}
        value={importance}
        onChange={(e) => setImportance(e.target.value as ImportanceFilter)}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="ALL">{t("all")}</MenuItem>
        {IMPORTANCE_VALUES.map((value) => (
          <MenuItem key={value} value={value}>
            {tImp(value)}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        size="small"
        placeholder={t("search")}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{ flex: 1 }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          },
        }}
      />

      <Button variant="contained" startIcon={<AddIcon />} onClick={() => openCreate()}>
        {t("add")}
      </Button>
    </Stack>
  );
}
