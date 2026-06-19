"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { eventInputSchema, type EventInput } from "@/lib/validation/event.schema";
import { IMPORTANCE_VALUES } from "@/lib/events/types";

type Props = {
  formId: string;
  defaultValues: EventInput;
  onSubmit: (data: EventInput) => void;
};

export default function EventForm({ formId, defaultValues, onSubmit }: Props) {
  const t = useTranslations("events.fields");
  const tImp = useTranslations("events.importance");
  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventInput>({ resolver: zodResolver(eventInputSchema), defaultValues });

  return (
    <Stack
      component="form"
      id={formId}
      onSubmit={handleSubmit(onSubmit)}
      spacing={2}
      sx={{ mt: 1 }}
    >
      <TextField
        label={t("title")}
        error={!!errors.title}
        autoFocus
        fullWidth
        {...register("title")}
      />
      <Controller
        control={control}
        name="startsAt"
        render={({ field }) => (
          <DateTimePicker
            label={t("startsAt")}
            value={field.value}
            onChange={(value) => field.onChange(value)}
            slotProps={{ textField: { fullWidth: true, error: !!errors.startsAt } }}
          />
        )}
      />
      <Controller
        control={control}
        name="importance"
        render={({ field }) => (
          <TextField select label={t("importance")} fullWidth {...field}>
            {IMPORTANCE_VALUES.map((value) => (
              <MenuItem key={value} value={value}>
                {tImp(value)}
              </MenuItem>
            ))}
          </TextField>
        )}
      />
      <TextField
        label={t("description")}
        multiline
        rows={3}
        error={!!errors.description}
        fullWidth
        {...register("description")}
      />
    </Stack>
  );
}
