import { ContentType } from "../backend";

export { ContentType };
export type {
  ContentPublic,
  ContentId,
  UserProfile,
  FaqItem,
  HistoryEntry,
  DownloadEntry,
  CreateContentInput,
  CreateFaqInput,
} from "../backend";

export const CONTENT_TYPE_LABELS: Record<ContentType, string> = {
  [ContentType.poetry]: "Poetry",
  [ContentType.dua]: "Dua",
  [ContentType.song]: "Song",
};

export const CONTENT_TYPE_COLORS: Record<ContentType, string> = {
  [ContentType.poetry]: "text-primary bg-primary/10 border-primary/20",
  [ContentType.dua]: "text-accent bg-accent/10 border-accent/20",
  [ContentType.song]: "text-chart-2 bg-chart-2/10 border-chart-2/20",
};
