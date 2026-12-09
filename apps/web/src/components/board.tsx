import { ticketStatusLabels, ticketStatuses } from "@jiro/schema";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CreateTicketDialog } from "@/components/create-ticket-dialog";
import { TicketCard } from "@/components/ticket-card";
import { Badge } from "@/components/ui/badge";
import { ticketsQuery } from "@/lib/api";

export function Board() {
  const { data: tickets } = useSuspenseQuery(ticketsQuery);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Tableau</h1>
        <CreateTicketDialog />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {ticketStatuses.map((status) => {
          const column = tickets.filter((ticket) => ticket.status === status);
          return (
            <section key={status} className="flex flex-col gap-3 rounded-xl bg-muted p-3">
              <h2 className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                {ticketStatusLabels[status]}
                <Badge variant="secondary">{tickets.length}</Badge>
              </h2>
              {column.map((ticket) => (
                <TicketCard key={ticket.key} ticket={ticket} />
              ))}
            </section>
          );
        })}
      </div>
    </div>
  );
}
