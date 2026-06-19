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
import { loginSchema, type LoginInput } from "@/lib/validation/auth.schema";
import { loginAction, signInWithGoogle } from "@/lib/actions/auth";

export default function LoginForm({ googleEnabled }: { googleEnabled: boolean }) {
  const t = useTranslations("auth");
  const [pending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (data: LoginInput) => {
    setServerError(null);
    startTransition(async () => {
      const result = await loginAction(data);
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
          autoComplete="current-password"
          error={!!errors.password}
          {...register("password")}
        />
        <Button type="submit" variant="contained" size="large" disabled={pending}>
          {t("signIn")}
        </Button>
      </Box>

      {googleEnabled && (
        <>
          <Divider sx={{ my: 2 }}>{t("or")}</Divider>
          <form action={signInWithGoogle}>
            <Button type="submit" variant="outlined" size="large" fullWidth startIcon={<GoogleIcon />}>
              {t("continueWithGoogle")}
            </Button>
          </form>
        </>
      )}
    </>
  );
}
