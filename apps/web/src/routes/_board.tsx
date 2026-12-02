import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Board } from "@/components/board";
import { ticketsQuery } from "@/lib/api";

// Route sans chemin : le Tableau reste affiché sous la vue de détail d'un ticket.
export const Route = createFileRoute("/_board")({
  loader: ({ context }) => context.queryClient.ensureQueryData(ticketsQuery),
  component: BoardLayout,
});

function BoardLayout() {
  return (
    <>
      <Board />
      <Outlet />
    </>
  );
}
