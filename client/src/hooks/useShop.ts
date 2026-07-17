import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as shopApi from "../api/shop";

export function useShopItems() {
  return useQuery({ queryKey: ["shop-items"], queryFn: shopApi.fetchShopItems });
}

export function useShopMutations() {
  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["shop-items"] });
    queryClient.invalidateQueries({ queryKey: ["profile"] });
  };

  const purchase = useMutation({ mutationFn: shopApi.purchaseItem, onSuccess: invalidate });
  const equip = useMutation({ mutationFn: shopApi.equipItem, onSuccess: invalidate });
  const unequip = useMutation({ mutationFn: shopApi.unequipItem, onSuccess: invalidate });

  return { purchase, equip, unequip };
}
