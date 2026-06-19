export const IMPORTANCE_VALUES = ["NORMAL", "IMPORTANT", "CRITICAL"] as const;
export type Importance = (typeof IMPORTANCE_VALUES)[number];

export type EventDTO = {
  id: string;
  title: string;
  description: string | null;
  startsAt: string;
  importance: Importance;
  version: number;
};
