import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getTranslations } from "next-intl/server";
import AppLink from "@/components/ui/AppLink";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <Stack
      spacing={2}
      sx={{ alignItems: "center", justifyContent: "center", minHeight: "100dvh", textAlign: "center" }}
    >
      <Typography variant="h2" sx={{ fontWeight: 700 }}>
        404
      </Typography>
      <Typography sx={{ color: "text.secondary" }}>{t("description")}</Typography>
      <AppLink href="/calendar">{t("home")}</AppLink>
    </Stack>
  );
}
