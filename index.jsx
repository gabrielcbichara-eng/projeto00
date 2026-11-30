import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import AppShell from "@/components/gov/AppShell";
import SearchBar from "@/components/gov/SearchBar";
import AccountBanner from "@/components/home/AccountBanner";
import ServicesCard from "@/components/home/ServicesCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "gov.br — Início" },
      { name: "description", content: "Acesse seus serviços públicos e sua carteira de documentos digitais." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");

  return (
    <AppShell>
      <div className="space-y-5">
        <AccountBanner />
        <SearchBar value={query} onChange={setQuery} />
        <ServicesCard query={query} />
      </div>
    </AppShell>
  );
}