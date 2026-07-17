export type TaskSource = "MANUAL" | "CANVAS";

export interface Task {
  id: number;
  title: string;
  description: string | null;
  dueDate: string | null;
  completed: boolean;
  completedAt: string | null;
  source: TaskSource;
  canvasCourseName: string | null;
  canvasHtmlUrl: string | null;
  pointsAwarded: number | null;
  archivedFromCanvas: boolean;
}

export interface PomodoroSession {
  id: number;
  startedAt: string;
  endedAt: string | null;
  plannedWorkMinutes: number;
  plannedBreakMinutes: number;
  actualWorkSeconds: number | null;
  completed: boolean;
  linkedTaskId: number | null;
  pointsAwarded: number | null;
}

export type ShopItemCategory = "THEME" | "AVATAR_ACCENT";

export interface ThemePreview {
  "--color-accent": string;
  "--color-accent-hover": string;
  "--color-accent-soft": string;
}

export interface AvatarAccentPreview {
  icon: string;
}

export interface ShopItem {
  id: number;
  name: string;
  description: string | null;
  category: ShopItemCategory;
  price: number;
  previewData: ThemePreview | AvatarAccentPreview;
  owned: boolean;
  equipped: boolean;
}

export interface EquippedItem {
  id: number;
  name: string;
  previewData: ThemePreview | AvatarAccentPreview;
}

export interface Profile {
  currentBalance: number;
  lifetimeEarned: number;
  equipped: {
    theme: EquippedItem | null;
    avatarAccent: EquippedItem | null;
  };
}

export interface CanvasSettings {
  domain: string | null;
  hasToken: boolean;
  lastSyncedAt: string | null;
  syncEnabled: boolean;
}
