import type { Ticket } from "@jiro/schema";
import { Link } from "@tanstack/react-router";
import { PriorityIcon } from "@/components/priority-icon";
import { StatusSelect } from "@/components/status-select";
import { Card } from "@/components/ui/card";
import { useUpdateTicket } from "@/lib/api";

export function TicketCard({ ticket }: { ticket: Ticket }) {
  const updateTicket = useUpdateTicket();

  return (
    <Card className="gap-3 p-3">
      <Link
        to="/tickets/$key"
        params={{ key: ticket.key }}
        className="text-sm font-medium hover:underline"
      >
        {ticket.title}
      </Link>
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-1">
          <PriorityIcon priority={ticket.priority} />
          <span className="text-xs text-muted-foreground">{ticket.key}</span>
        </span>
        <StatusSelect
          size="sm"
          value={ticket.status}
          disabled={updateTicket.isPending}
          onChange={(status) => updateTicket.mutate({ key: ticket.key, status })}
        />
      </div>
    </Card>
  );
}
