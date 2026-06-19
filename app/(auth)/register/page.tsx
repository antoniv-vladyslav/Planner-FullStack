import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { getTranslations } from "next-intl/server";
import { isGoogleConfigured } from "@/lib/env";
import RegisterForm from "@/components/auth/RegisterForm";
import AppLink from "@/components/ui/AppLink";

export default async function RegisterPage() {
  const t = await getTranslations("auth");

  return (
    <Stack spacing={3}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        {t("registerTitle")}
      </Typography>
      <RegisterForm googleEnabled={isGoogleConfigured} />
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {t("haveAccount")} <AppLink href="/login">{t("loginLink")}</AppLink>
      </Typography>
    </Stack>
  );
}
