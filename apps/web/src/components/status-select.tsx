import { ticketStatusLabels, ticketStatuses, type TicketStatus } from "@jiro/schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  value: TicketStatus;
  onChange: (status: TicketStatus) => void;
  size?: "sm" | "default";
  disabled?: boolean;
};

export function StatusSelect({ value, onChange, size = "default", disabled }: Props) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as TicketStatus)} disabled={disabled}>
      <SelectTrigger size={size} aria-label="Statut">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ticketStatuses.map((status) => (
          <SelectItem key={status} value={status}>
            {ticketStatusLabels[status]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
