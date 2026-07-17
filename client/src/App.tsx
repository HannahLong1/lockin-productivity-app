import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { TasksPage } from "./pages/TasksPage";
import { PomodoroPage } from "./pages/PomodoroPage";
import { ShopPage } from "./pages/ShopPage";
import { SettingsPage } from "./pages/SettingsPage";

function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<TasksPage />} />
        <Route path="/pomodoro" element={<PomodoroPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
