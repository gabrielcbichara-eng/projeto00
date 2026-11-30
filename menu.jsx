import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, LogOut, Wallet, PlusCircle, IdCard, QrCode } from "lucide-react";
import PageHeader from "@/components/gov/PageHeader";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/menu")({
  head: () => ({ meta: [{ title: "Menu — gov.br" }] }),
  component: MenuPage,
});

const links = [
  { label: "Carteira de documentos", to: "/carteira", icon: Wallet },
  { label: "Adicionar documento", to: "/carteira/novo", icon: PlusCircle },
  { label: "Meus dados", to: "/dados", icon: IdCard },
  { label: "Código de acesso", to: "/qr", icon: QrCode },
];

function MenuPage() {
  const { user, logout } = useAuth();

  return (
    <>
      <PageHeader title="Menu" />

      <div className="mb-4 rounded-2xl bg-[linear-gradient(120deg,#1351B4_0%,#071D41_100%)] p-5 text-white">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/75">Conta gov.br</p>
        <p className="mt-1 text-lg font-bold">{user?.full_name ?? "Visitante"}</p>
        <p className="text-sm text-white/80">{user?.email}</p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        {links.map((link, index) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              className={`flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#F7F9FC] ${
                index > 0 ? "border-t border-[#EDF0F5]" : ""
              }`}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#EEF3FB] text-[#1351B4]">
                <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.8} />
              </span>
              <span className="flex-1 text-[0.95rem] font-semibold text-[#0C326F]">{link.label}</span>
              <ChevronRight className="h-5 w-5 text-[#9AA5B5]" />
            </Link>
          );
        })}
      </div>

      <button
        type="button"
        onClick={logout}
        className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[#D5DCE8] bg-white text-[0.9rem] font-bold text-[#B3261E] transition-colors hover:bg-[#FDECEC]"
      >
        <LogOut className="h-4 w-4" />
        Sair da conta
      </button>

      <p className="mt-6 text-center text-xs text-muted-foreground">gov.br · Carteira de documentos</p>
    </>
  );
}