import type { AppType } from "@jiro/api";
import type { CreateTicket, UpdateTicket } from "@jiro/schema";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";
import { hc } from "hono/client";

// Client RPC typé à partir de l'API : un changement de contrat casse le typage ici.
const client = hc<AppType>("/");

export const ticketsQuery = queryOptions({
  queryKey: ["tickets"],
  queryFn: async () => {
    const res = await client.api.tickets.$get();
    return res.json();
  },
});

export const ticketQuery = (key: string) =>
  queryOptions({
    queryKey: ["tickets", key],
    queryFn: async () => {
      const res = await client.api.tickets[":key"].$get({ param: { key } });
      if (res.status === 404) throw new Error(`Le ticket ${key} n'existe pas.`);
      return res.json();
    },
  });

export function useCreateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (json: CreateTicket) => {
      const res = await client.api.tickets.$post({ json });
      if (!res.ok) throw new Error("Impossible de créer le ticket.");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tickets"] }),
  });
}

export function useUpdateTicket() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ key, ...json }: UpdateTicket & { key: string }) => {
      const res = await client.api.tickets[":key"].$patch({ param: { key }, json });
      if (!res.ok) throw new Error("Impossible de modifier le ticket.");
      return res.json();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tickets"] }),
  });
}
