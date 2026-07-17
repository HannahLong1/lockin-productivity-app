import { NavLink } from "react-router-dom";
import { CurrencyBadge } from "./CurrencyBadge";

const LINKS = [
  { to: "/", label: "Tasks" },
  { to: "/pomodoro", label: "Pomodoro" },
  { to: "/shop", label: "Shop" },
  { to: "/settings", label: "Settings" },
];

export function NavBar() {
  return (
    <header className="flex items-center justify-between border-b border-neutral-200 px-6 py-3 dark:border-neutral-800">
      <div className="flex items-center gap-6">
        <span className="text-lg font-bold">LockIn</span>
        <nav className="flex gap-4">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[var(--color-accent)]"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <CurrencyBadge />
    </header>
  );
}
