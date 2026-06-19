import { create } from "zustand";
import type { EventDTO, Importance } from "@/lib/events/types";

export type ViewMode = "calendar" | "list";
export type ImportanceFilter = Importance | "ALL";

type DialogState =
  | { open: false }
  | { open: true; mode: "create"; date: string | null }
  | { open: true; mode: "edit"; event: EventDTO };

interface UIState {
  view: ViewMode;
  search: string;
  importance: ImportanceFilter;
  dialog: DialogState;
  deleting: EventDTO | null;
  setView: (view: ViewMode) => void;
  setSearch: (search: string) => void;
  setImportance: (importance: ImportanceFilter) => void;
  openCreate: (date?: string | null) => void;
  openEdit: (event: EventDTO) => void;
  closeDialog: () => void;
  requestDelete: (event: EventDTO) => void;
  cancelDelete: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  view: "calendar",
  search: "",
  importance: "ALL",
  dialog: { open: false },
  deleting: null,
  setView: (view) => set({ view }),
  setSearch: (search) => set({ search }),
  setImportance: (importance) => set({ importance }),
  openCreate: (date = null) => set({ dialog: { open: true, mode: "create", date } }),
  openEdit: (event) => set({ dialog: { open: true, mode: "edit", event } }),
  closeDialog: () => set({ dialog: { open: false } }),
  requestDelete: (event) => set({ deleting: event }),
  cancelDelete: () => set({ deleting: null }),
}));
