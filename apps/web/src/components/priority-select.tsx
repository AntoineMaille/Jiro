import { ticketPriorities, ticketPriorityLabels, type TicketPriority } from "@jiro/schema";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {
  value: TicketPriority;
  onChange: (priority: TicketPriority) => void;
  id?: string;
  size?: "sm" | "default";
  disabled?: boolean;
};

export function PrioritySelect({ value, onChange, id, size = "default", disabled }: Props) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as TicketPriority)} disabled={disabled}>
      <SelectTrigger id={id} size={size} aria-label="Priorité">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ticketPriorities.map((priority) => (
          <SelectItem key={priority} value={priority}>
            {ticketPriorityLabels[priority]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
