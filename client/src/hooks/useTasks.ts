import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as tasksApi from "../api/tasks";

export function useTasks() {
  return useQuery({ queryKey: ["tasks"], queryFn: tasksApi.fetchTasks });
}

export function useTaskMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["profile"] });
  };

  const create = useMutation({
    mutationFn: tasksApi.createTask,
    onSuccess: invalidate,
  });

  const complete = useMutation({
    mutationFn: tasksApi.completeTask,
    onSuccess: invalidate,
  });

  const uncomplete = useMutation({
    mutationFn: tasksApi.uncompleteTask,
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: tasksApi.deleteTask,
    onSuccess: invalidate,
  });

  return { create, complete, uncomplete, remove };
}
