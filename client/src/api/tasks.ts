import { apiFetch } from "./client";
import type { Task } from "./types";

export function fetchTasks(): Promise<Task[]> {
  return apiFetch<Task[]>("/tasks");
}

export function createTask(data: { title: string; description?: string; dueDate?: string }): Promise<Task> {
  return apiFetch<Task>("/tasks", { method: "POST", body: JSON.stringify(data) });
}

export function completeTask(id: number): Promise<{ task: Task; pointsAwarded: number; newBalance: number }> {
  return apiFetch(`/tasks/${id}/complete`, { method: "PATCH" });
}

export function uncompleteTask(id: number): Promise<{ task: Task; pointsRevoked: number; newBalance: number }> {
  return apiFetch(`/tasks/${id}/uncomplete`, { method: "PATCH" });
}

export function deleteTask(id: number): Promise<void> {
  return apiFetch(`/tasks/${id}`, { method: "DELETE" });
}
