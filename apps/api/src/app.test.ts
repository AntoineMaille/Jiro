import { createDb } from "@jiro/db/client";
import type { Ticket } from "@jiro/schema";
import { beforeEach, describe, expect, it } from "vitest";
import { createApp } from "./app";

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  app = createApp(createDb(":memory:"));
});

function createTicket(body: unknown) {
  return app.request("/api/tickets", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function patchTicket(key: string, body: unknown) {
  return app.request(`/api/tickets/${key}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

function deleteTicket(key: string) {
  return app.request(`/api/tickets/${key}`, { method: "DELETE" });
}

describe("POST /api/tickets", () => {
  it("crée un ticket en To Do avec une clé séquentielle", async () => {
    const res = await createTicket({ title: "  Premier ticket  " });
    expect(res.status).toBe(201);

    const ticket: Ticket = await res.json();
    expect(ticket).toMatchObject({
      key: "JIR-1",
      title: "Premier ticket",
      description: null,
      status: "todo",
    });

    const second: Ticket = await (await createTicket({ title: "Second" })).json();
    expect(second.key).toBe("JIR-2");
  });

  it("ignore le statut fourni à la création", async () => {
    const ticket: Ticket = await (await createTicket({ title: "x", status: "done" })).json();
    expect(ticket.status).toBe("todo");
  });

  it("donne la priorité Medium à un ticket créé sans priorité", async () => {
    const ticket: Ticket = await (await createTicket({ title: "x" })).json();
    expect(ticket.priority).toBe("medium");
  });

  it("conserve la priorité fournie à la création", async () => {
    const ticket: Ticket = await (await createTicket({ title: "x", priority: "highest" })).json();
    expect(ticket.priority).toBe("highest");
  });

  it("refuse une priorité inconnue à la création", async () => {
    const res = await createTicket({ title: "x", priority: "urgent" });
    expect(res.status).toBe(400);
  });

  it("refuse un titre vide", async () => {
    const res = await createTicket({ title: "   " });
    expect(res.status).toBe(400);
  });
});

describe("GET /api/tickets", () => {
  it("liste les tickets dans l'ordre de création", async () => {
    await createTicket({ title: "A" });
    await createTicket({ title: "B" });

    const res = await app.request("/api/tickets");
    const list: Ticket[] = await res.json();
    expect(list.map((t) => t.key)).toEqual(["JIR-1", "JIR-2"]);
  });

  it("renvoie la priorité de chaque ticket", async () => {
    await createTicket({ title: "A", priority: "high" });
    await createTicket({ title: "B" });

    const list: Ticket[] = await (await app.request("/api/tickets")).json();
    expect(list.map((t) => t.priority)).toEqual(["high", "medium"]);
  });
});

describe("GET /api/tickets/:key", () => {
  it("renvoie le ticket", async () => {
    await createTicket({ title: "A", description: "Détail", priority: "lowest" });

    const res = await app.request("/api/tickets/JIR-1");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      key: "JIR-1",
      description: "Détail",
      priority: "lowest",
    });
  });

  it("lit une clé à plusieurs chiffres", async () => {
    for (let i = 0; i < 12; i++) await createTicket({ title: `T${i + 1}` });

    const res = await app.request("/api/tickets/JIR-12");
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ key: "JIR-12", title: "T12" });
  });

  it.each(["JIR-99", "JIR-0", "ABC-1", "nope"])("renvoie 404 pour %s", async (key) => {
    const res = await app.request(`/api/tickets/${key}`);
    expect(res.status).toBe(404);
  });
});

describe("PATCH /api/tickets/:key", () => {
  it("modifie le titre, la description et le statut", async () => {
    await createTicket({ title: "A", description: "Détail" });

    const res = await patchTicket("JIR-1", { title: "B", description: "", status: "in_progress" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      key: "JIR-1",
      title: "B",
      description: null,
      status: "in_progress",
    });
  });

  it("conserve la description quand seul le statut change", async () => {
    await createTicket({ title: "A", description: "Détail" });

    const res = await patchTicket("JIR-1", { status: "in_progress" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ description: "Détail", status: "in_progress" });
  });

  it("modifie seulement la priorité sans toucher aux autres champs", async () => {
    await createTicket({ title: "A", description: "Détail" });
    await patchTicket("JIR-1", { status: "in_progress" });

    const res = await patchTicket("JIR-1", { priority: "low" });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({
      title: "A",
      description: "Détail",
      status: "in_progress",
      priority: "low",
    });

    const reread: Ticket = await (await app.request("/api/tickets/JIR-1")).json();
    expect(reread).toMatchObject({ title: "A", status: "in_progress", priority: "low" });
  });

  it("refuse une priorité inconnue", async () => {
    await createTicket({ title: "A" });
    const res = await patchTicket("JIR-1", { priority: "urgent" });
    expect(res.status).toBe(400);
  });

  it("refuse un statut inconnu", async () => {
    await createTicket({ title: "A" });
    const res = await patchTicket("JIR-1", { status: "blocked" });
    expect(res.status).toBe(400);
  });

  it("renvoie 404 pour un ticket inconnu", async () => {
    const res = await patchTicket("JIR-42", { title: "B" });
    expect(res.status).toBe(404);
  });
});

describe("DELETE /api/tickets/:key", () => {
  it("supprime le ticket, qui disparaît des lectures", async () => {
    await createTicket({ title: "A" });
    await createTicket({ title: "B" });

    const res = await deleteTicket("JIR-1");
    expect(res.status).toBe(204);
    expect(await res.text()).toBe("");

    expect((await app.request("/api/tickets/JIR-1")).status).toBe(404);
    const list: Ticket[] = await (await app.request("/api/tickets")).json();
    expect(list.map((t) => t.key)).toEqual(["JIR-2"]);
  });

  it.each(["JIR-999", "ABC"])("renvoie 404 pour %s", async (key) => {
    const res = await deleteTicket(key);
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "Ticket not found" });
  });

  it("renvoie 404 pour un ticket déjà supprimé", async () => {
    await createTicket({ title: "A" });
    await deleteTicket("JIR-1");

    const res = await deleteTicket("JIR-1");
    expect(res.status).toBe(404);
  });

  it("ne réattribue jamais la clé d'un ticket supprimé", async () => {
    await createTicket({ title: "A" });
    await createTicket({ title: "B" });
    await deleteTicket("JIR-2");

    const ticket: Ticket = await (await createTicket({ title: "C" })).json();
    expect(ticket.key).toBe("JIR-3");
  });
});
