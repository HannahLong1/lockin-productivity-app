import { createContext, useContext, useEffect } from "react";
import { useProfile } from "../hooks/useProfile";
import type { ThemePreview } from "../api/types";

const ThemeContext = createContext<null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { data: profile } = useProfile();

  useEffect(() => {
    const theme = profile?.equipped.theme?.previewData as ThemePreview | undefined;
    const root = document.documentElement;
    if (theme) {
      root.style.setProperty("--color-accent", theme["--color-accent"]);
      root.style.setProperty("--color-accent-hover", theme["--color-accent-hover"]);
      root.style.setProperty("--color-accent-soft", theme["--color-accent-soft"]);
    } else {
      root.style.removeProperty("--color-accent");
      root.style.removeProperty("--color-accent-hover");
      root.style.removeProperty("--color-accent-soft");
    }
  }, [profile?.equipped.theme]);

  return <ThemeContext.Provider value={null}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
