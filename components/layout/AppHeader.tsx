import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import EventNoteIcon from "@mui/icons-material/EventNote";
import { getTranslations } from "next-intl/server";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import UserMenu from "./UserMenu";

export default async function AppHeader({
  email,
  name,
}: {
  email: string;
  name?: string | null;
}) {
  const t = await getTranslations("common");

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ gap: 1 }}>
        <EventNoteIcon color="primary" />
        <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
          {t("appName")}
        </Typography>
        <LanguageSwitcher />
        <ThemeToggle />
        <UserMenu email={email} name={name} />
      </Toolbar>
    </AppBar>
  );
}
