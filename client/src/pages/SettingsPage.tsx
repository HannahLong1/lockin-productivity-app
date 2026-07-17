import { CanvasSettingsForm } from "../components/settings/CanvasSettingsForm";

export function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold">Settings</h1>
      <CanvasSettingsForm />
    </div>
  );
}
