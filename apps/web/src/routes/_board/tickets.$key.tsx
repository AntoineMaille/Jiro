import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { TicketDetailDialog } from "@/components/ticket-detail-dialog";
import { ticketQuery } from "@/lib/api";

export const Route = createFileRoute("/_board/tickets/$key")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(ticketQuery(params.key)),
  component: TicketRoute,
  errorComponent: ({ error }) => (
    <p className="mt-6 text-sm text-destructive">
      {error instanceof Error ? error.message : "Erreur inattendue."}
    </p>
  ),
});

function TicketRoute() {
  const { key } = Route.useParams();
  const { data: ticket } = useSuspenseQuery(ticketQuery(key));
  const navigate = useNavigate();

  return <TicketDetailDialog ticket={ticket} onClose={() => navigate({ to: "/" })} />;
}
