import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as canvasApi from "../api/canvas";

export function useCanvasSettings() {
  return useQuery({ queryKey: ["canvas-settings"], queryFn: canvasApi.fetchCanvasSettings });
}

export function useCanvasMutations() {
  const queryClient = useQueryClient();
  const invalidateSettings = () => queryClient.invalidateQueries({ queryKey: ["canvas-settings"] });
  const invalidateAfterSync = () => {
    queryClient.invalidateQueries({ queryKey: ["canvas-settings"] });
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
  };

  const save = useMutation({ mutationFn: canvasApi.saveCanvasSettings, onSuccess: invalidateSettings });
  const disconnect = useMutation({ mutationFn: canvasApi.disconnectCanvas, onSuccess: invalidateSettings });
  const sync = useMutation({ mutationFn: canvasApi.syncCanvas, onSuccess: invalidateAfterSync });

  return { save, disconnect, sync };
}
