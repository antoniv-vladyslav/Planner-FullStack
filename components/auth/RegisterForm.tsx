"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Divider from "@mui/material/Divider";
import GoogleIcon from "@mui/icons-material/Google";
import { registerSchema, type RegisterInput } from "@/lib/validation/auth.schema";
import { registerAction, signInWithGoogle } from "@/lib/actions/auth";

export default function RegisterForm({ googleEnabled }: { googleEnabled: boolean }) {
  const t = useTranslations("auth");
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = (data: RegisterInput) => {
    setServerError(null);
    startTransition(async () => {
      const result = await registerAction(data);
      if (result?.error) setServerError(t(`errors.${result.error}`));
    });
  };

  return (
    <>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        {serverError && <Alert severity="error">{serverError}</Alert>}
        <TextField
          label={t("name")}
          autoComplete="name"
          error={!!errors.name}
          {...register("name")}
        />
        <TextField
          label={t("email")}
          type="email"
          autoComplete="email"
          error={!!errors.email}
          helperText={errors.email ? t("errors.invalidEmail") : undefined}
          {...register("email")}
        />
        <TextField
          label={t("password")}
          type="password"
          autoComplete="new-password"
          error={!!errors.password}
          helperText={errors.password ? t("errors.passwordTooShort") : undefined}
          {...register("password")}
        />
        <TextField
          label={t("confirmPassword")}
          type="password"
          autoComplete="new-password"
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword ? t("errors.passwordsMismatch") : undefined}
          {...register("confirmPassword")}
        />
        <Button type="submit" variant="contained" size="large" disabled={pending}>
          {t("signUp")}
        </Button>
      </Box>

      {googleEnabled && (
        <>
          <Divider sx={{ my: 2 }}>{t("or")}</Divider>
          <form action={signInWithGoogle}>
            <Button
              type="submit"
              variant="outlined"
              size="large"
              fullWidth
              startIcon={<GoogleIcon />}
            >
              {t("continueWithGoogle")}
            </Button>
          </form>
        </>
      )}
    </>
  );
}
