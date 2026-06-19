import Typography from "@mui/material/Typography";
import { getTranslations } from "next-intl/server";

export default async function CalendarPage() {
  const t = await getTranslations("nav");

  return (
    <Typography variant="h4" sx={{ fontWeight: 700 }}>
      {t("calendar")}
    </Typography>
  );
}
