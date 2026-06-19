"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useSnackbar } from "notistack";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogActions from "@mui/material/DialogActions";
import { useUIStore } from "@/lib/store/ui-store";
import { deleteEvent, restoreEvent } from "@/lib/actions/events";

export default function DeleteDialog() {
  const event = useUIStore((s) => s.deleting);
  const cancel = useUIStore((s) => s.cancelDelete);
  const t = useTranslations("events");
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (!event) return null;

  const confirm = () => {
    startTransition(async () => {
      const result = await deleteEvent({ id: event.id });
      if (result?.serverError) {
        enqueueSnackbar(t("errors.deleteFailed"), { variant: "error" });
        return;
      }
      cancel();
      router.refresh();
      enqueueSnackbar(t("deleted"), {
        action: (key) => (
          <Button
            color="inherit"
            size="small"
            onClick={async () => {
              closeSnackbar(key);
              await restoreEvent({ id: event.id });
              router.refresh();
            }}
          >
            {t("undo")}
          </Button>
        ),
      });
    });
  };

  return (
    <Dialog open onClose={cancel} maxWidth="xs" fullWidth>
      <DialogTitle>{t("deleteTitle")}</DialogTitle>
      <DialogContent>
        <DialogContentText>
          {t("deleteConfirm", { title: event.title })}
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={cancel} disabled={pending}>
          {t("cancel")}
        </Button>
        <Button onClick={confirm} color="error" variant="contained" disabled={pending}>
          {t("delete")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
