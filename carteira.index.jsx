import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Wallet } from "lucide-react";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/gov/PageHeader";
import DocumentCard from "@/components/documents/DocumentCard";

export const Route = createFileRoute("/_authed/carteira/")({
  head: () => ({ meta: [{ title: "Carteira de documentos — gov.br" }] }),
  component: WalletPage,
});

function WalletPage() {
  const { data: documents = [], isLoading } = useQuery({
    queryKey: ["wallet-documents"],
    queryFn: async () => {
      const page = await base44.entities.WalletDocument.list({ sort: "-created_date", limit: 100 });
      return Array.isArray(page) ? page : (page?.items ?? []);
    },
  });

  return (
    <>
      <PageHeader title="Carteira de documentos" />

      {isLoading ? (
        <div className="space-y-3">
          <div className="h-40 animate-pulse rounded-2xl bg-white/80" />
          <div className="h-40 animate-pulse rounded-2xl bg-white/80" />
        </div>
      ) : documents.length === 0 ? (
        <div className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-[#C7D2E0] bg-white px-6 py-12 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-[#EEF3FB] text-[#1351B4]">
            <Wallet className="h-7 w-7" strokeWidth={1.7} />
          </span>
          <p className="mt-4 text-base font-bold text-[#071D41]">Sua carteira está vazia</p>
          <p className="mt-1 max-w-[16rem] text-sm text-muted-foreground">
            Adicione seus documentos para tê-los sempre à mão, como na sua carteira física.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {documents.map((document) => (
            <DocumentCard key={document.id} document={document} />
          ))}
        </div>
      )}

      <div className="h-24" aria-hidden />

      <Link
        to="/carteira/novo"
        className="fixed bottom-[6rem] left-1/2 z-30 flex h-14 w-[calc(100%-2rem)] max-w-[40rem] -translate-x-1/2 items-center justify-center rounded-full bg-[#144498] text-[1rem] font-medium text-white shadow-[0_10px_24px_-12px_rgba(7,29,65,0.6)] transition-colors hover:bg-[#0F3578]"
      >
        Adicionar documento
      </Link>
    </>
  );
}