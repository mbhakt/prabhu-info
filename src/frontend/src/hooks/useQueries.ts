import { createActor } from "@/backend";
import type { EnquiryForm } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export function useEnquiryCount() {
  const { actor } = useActor(createActor);
  return useQuery<bigint>({
    queryKey: ["enquiryCount"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.getEnquiryCount();
    },
    enabled: !!actor,
  });
}

export function useSubmitEnquiry() {
  const queryClient = useQueryClient();
  const { actor } = useActor(createActor);

  return useMutation({
    mutationFn: async (data: EnquiryForm) => {
      if (!actor) throw new Error("Backend not available");
      const result = await actor.submitEnquiry(
        data.name,
        data.phone,
        data.email,
        data.company,
        data.serviceRequired,
        data.message,
      );
      if (result.__kind__ === "err") {
        throw new Error(result.err);
      }
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["enquiryCount"] });
    },
  });
}
