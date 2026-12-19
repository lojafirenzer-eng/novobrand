import { createFileRoute } from "@tanstack/react-router";
import { AgenteAdminConsole } from "@/components/admin/AgenteAdminConsole";

export const Route = createFileRoute("/admin/chat")({
  head: () => ({
    meta: [
      { title: "Painel Admin — Conversas & IA da Camila | Crocá" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AgenteAdminConsole,
});
