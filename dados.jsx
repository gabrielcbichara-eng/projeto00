import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouteContext } from "@tanstack/react-router";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/gov/PageHeader";

export const Route = createFileRoute("/_authed/dados")({
  head: () => ({ meta: [{ title: "Meus dados — gov.br" }] }),
  component: DataPage,
});

function DataPage() {
  const { user } = useRouteContext({ from: "/_authed" });
  const { data: count = 0 } = useQuery({
    queryKey: ["wallet-documents-count"],
    queryFn: () => base44.entities.WalletDocument.count({}),
  });

  const rows = [
    { label: "Nome completo", value: user?.full_name },
    { label: "E-mail", value: user?.email },
    { label: "Nível da conta", value: "Ouro" },
    { label: "Documentos na carteira", value: String(count) },
  ].filter((row) => row.value);

  return (
    <>
      <PageHeader title="Meus dados" />

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-start justify-between gap-4 px-4 py-3.5 ${index > 0 ? "border-t border-[#EDF0F5]" : ""}`}
          >
            <span className="text-[0.82rem] font-medium text-muted-foreground">{row.label}</span>
            <span className="max-w-[60%] break-words text-right text-[0.9rem] font-semibold text-[#071D41]">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <Link
        to="/carteira"
        className="mt-4 flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3.5"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EEF3FB] text-[#1351B4]">
          <ShieldCheck className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.8} />
        </span>
        <span className="flex-1 text-[0.95rem] font-semibold text-[#0C326F]">Ver carteira de documentos</span>
        <ChevronRight className="h-5 w-5 text-[#9AA5B5]" />
      </Link>

      <p className="mt-6 px-1 text-xs leading-relaxed text-muted-foreground">
        Seus dados são usados apenas para identificar você nos serviços digitais. Você pode solicitar a
        correção de qualquer informação a qualquer momento.
      </p>
    </>
  );
}