import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getTranslations } from "next-intl/server";
import { isGoogleConfigured } from "@/lib/env";
import LoginForm from "@/components/auth/LoginForm";
import AppLink from "@/components/ui/AppLink";

export default async function LoginPage() {
  const t = await getTranslations("auth");

  return (
    <Stack spacing={3}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        {t("loginTitle")}
      </Typography>
      <LoginForm googleEnabled={isGoogleConfigured} />
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {t("noAccount")} <AppLink href="/register">{t("registerLink")}</AppLink>
      </Typography>
    </Stack>
  );
}
