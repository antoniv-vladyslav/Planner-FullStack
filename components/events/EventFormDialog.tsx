"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useSnackbar } from "notistack";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import { useUIStore } from "@/lib/store/ui-store";
import { createEvent, updateEvent } from "@/lib/actions/events";
import type { EventInput } from "@/lib/validation/event.schema";
import EventForm from "./EventForm";

const FORM_ID = "event-form";

export default function EventFormDialog() {
  const dialog = useUIStore((s) => s.dialog);
  const close = useUIStore((s) => s.closeDialog);
  const t = useTranslations("events");
  const { enqueueSnackbar } = useSnackbar();
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (!dialog.open) return null;
  const isEdit = dialog.mode === "edit";

  const defaultValues: EventInput = isEdit
    ? {
        title: dialog.event.title,
        description: dialog.event.description ?? "",
        startsAt: new Date(dialog.event.startsAt),
        importance: dialog.event.importance,
      }
    : {
        title: "",
        description: "",
        startsAt: dialog.date ? new Date(dialog.date) : new Date(),
        importance: "NORMAL",
      };

  const onSubmit = (data: EventInput) => {
    startTransition(async () => {
      const result = isEdit
        ? await updateEvent({ ...data, id: dialog.event.id, version: dialog.event.version })
        : await createEvent(data);

      if (result?.serverError || result?.validationErrors) {
        enqueueSnackbar(t("errors.saveFailed"), { variant: "error" });
        return;
      }
      if (result?.data && result.data.ok === false) {
        enqueueSnackbar(t("errors.conflict"), { variant: "warning" });
        return;
      }
      enqueueSnackbar(isEdit ? t("updated") : t("created"), { variant: "success" });
      router.refresh();
      close();
    });
  };

  return (
    <Dialog open onClose={close} fullWidth maxWidth="sm">
      <DialogTitle>{isEdit ? t("editTitle") : t("createTitle")}</DialogTitle>
      <DialogContent>
        <EventForm formId={FORM_ID} defaultValues={defaultValues} onSubmit={onSubmit} />
      </DialogContent>
      <DialogActions>
        <Button onClick={close} disabled={pending}>
          {t("cancel")}
        </Button>
        <Button type="submit" form={FORM_ID} variant="contained" disabled={pending}>
          {t("save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
