import { defaultTicketPriority, type TicketPriority } from "@jiro/schema";
import { useState, type FormEvent } from "react";
import { PrioritySelect } from "@/components/priority-select";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useCreateTicket } from "@/lib/api";

export function CreateTicketDialog() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TicketPriority>(defaultTicketPriority);
  const createTicket = useCreateTicket();

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setTitle("");
      setDescription("");
      setPriority(defaultTicketPriority);
      createTicket.reset();
    }
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    createTicket.mutate(
      { title, description, priority },
      { onSuccess: () => handleOpenChange(false) },
    );
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>Nouveau ticket</Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <DialogHeader>
            <DialogTitle>Nouveau ticket</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-title">Titre</Label>
            <Input
              id="new-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={200}
              required
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-description">Description</Label>
            <Textarea
              id="new-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={10_000}
              rows={5}
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="new-priority">Priorité</Label>
            <PrioritySelect id="new-priority" value={priority} onChange={setPriority} />
          </div>
          {createTicket.error && (
            <p className="text-sm text-destructive">{createTicket.error.message}</p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={createTicket.isPending}>
              Créer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
