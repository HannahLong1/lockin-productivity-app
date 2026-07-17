import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as sessionsApi from "../api/sessions";

export function useSessionHistory() {
  return useQuery({ queryKey: ["sessions"], queryFn: () => sessionsApi.fetchSessions() });
}

export function useSessionMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["sessions"] });
    queryClient.invalidateQueries({ queryKey: ["profile"] });
  };

  const start = useMutation({ mutationFn: sessionsApi.startSession });
  const complete = useMutation({
    mutationFn: ({ id, actualWorkSeconds }: { id: number; actualWorkSeconds: number }) =>
      sessionsApi.completeSession(id, actualWorkSeconds),
    onSuccess: invalidate,
  });
  const cancel = useMutation({
    mutationFn: ({ id, actualWorkSeconds }: { id: number; actualWorkSeconds?: number }) =>
      sessionsApi.cancelSession(id, actualWorkSeconds),
    onSuccess: invalidate,
  });

  return { start, complete, cancel };
}
