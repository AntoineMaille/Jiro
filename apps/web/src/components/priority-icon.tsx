import { ticketPriorityLabels, type TicketPriority } from "@jiro/schema";
import {
  ChevronDown,
  ChevronsDown,
  ChevronsUp,
  ChevronUp,
  Equal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const priorityIcons = {
  highest: { Icon: ChevronsUp, className: "text-red-600" },
  high: { Icon: ChevronUp, className: "text-orange-500" },
  medium: { Icon: Equal, className: "text-amber-500" },
  low: { Icon: ChevronDown, className: "text-sky-500" },
  lowest: { Icon: ChevronsDown, className: "text-blue-600" },
} as const satisfies Record<TicketPriority, { Icon: LucideIcon; className: string }>;

export function PriorityIcon({ priority }: { priority: TicketPriority }) {
  const { Icon, className } = priorityIcons[priority];
  const label = ticketPriorityLabels[priority];
  return (
    // Le `<title>` SVG fait office d'attribut `title` : il s'affiche au survol.
    <Icon aria-label={label} className={cn("size-4 shrink-0", className)}>
      <title>{label}</title>
    </Icon>
  );
}
