import Link from "next/link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import MuiLink from "@mui/material/Link";
import { getTranslations } from "next-intl/server";
import RegisterForm from "@/components/auth/RegisterForm";

export default async function RegisterPage() {
  const t = await getTranslations("auth");

  return (
    <Stack spacing={3}>
      <Typography variant="h4" sx={{ fontWeight: 700 }}>
        {t("registerTitle")}
      </Typography>
      <RegisterForm />
      <Typography variant="body2" sx={{ color: "text.secondary" }}>
        {t("haveAccount")}{" "}
        <MuiLink component={Link} href="/login">
          {t("loginLink")}
        </MuiLink>
      </Typography>
    </Stack>
  );
}
