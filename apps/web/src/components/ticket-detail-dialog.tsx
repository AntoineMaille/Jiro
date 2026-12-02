import type { Ticket } from "@jiro/schema";
import { useState, type FormEvent } from "react";
import { StatusSelect } from "@/components/status-select";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useUpdateTicket } from "@/lib/api";

type Props = {
  ticket: Ticket;
  onClose: () => void;
};

export function TicketDetailDialog({ ticket, onClose }: Props) {
  const [title, setTitle] = useState(ticket.title);
  const [description, setDescription] = useState(ticket.description ?? "");
  const updateTicket = useUpdateTicket();

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    updateTicket.mutate({ key: ticket.key, title, description }, { onSuccess: onClose });
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>{ticket.key}</DialogTitle>
            <DialogDescription>
              Créé le {new Date(ticket.createdAt).toLocaleString("fr-FR")}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={10_000}
              rows={6}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Statut</Label>
            <StatusSelect
              value={ticket.status}
              disabled={updateTicket.isPending}
              onChange={(status) => updateTicket.mutate({ key: ticket.key, status })}
            />
          </div>
          {updateTicket.error && (
            <p className="text-sm text-destructive">{updateTicket.error.message}</p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={updateTicket.isPending}>
              Enregistrer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
