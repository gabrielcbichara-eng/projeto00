import { useState } from "react";
import { Eye, ShieldCheck } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

function firstName(name) {
  if (!name) return "";
  return name.trim().split(/\s+/)[0];
}

export default function AccountBanner() {
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [levelOpen, setLevelOpen] = useState(false);

  const greeting = isLoadingAuth
    ? "Olá"
    : isAuthenticated && user?.full_name
      ? `Olá, ${firstName(user.full_name).toUpperCase()}`
      : "Olá, visitante";

  return (
    <>
      <section className="relative overflow-hidden rounded-2xl bg-[linear-gradient(120deg,#1351B4_0%,#0C326F_60%,#071D41_100%)] p-6 text-white shadow-lg shadow-[#0C326F]/20">
        <div
          className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl"
          aria-hidden="true"
        />
        <p className="text-2xl font-bold leading-tight">{greeting}</p>
        <div className="mt-3 h-[3px] w-11 rounded-full bg-[#FFCD07]" />
        <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/85">
          {isAuthenticated ? "Sua conta é nível Ouro" : "Entre para ver o nível da sua conta"}
        </p>

        <div className="mt-5 flex justify-end">
          {isAuthenticated ? (
            <button
              type="button"
              onClick={() => setLevelOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.8rem] font-bold uppercase tracking-wide text-[#071D41] transition-transform active:scale-95"
            >
              <Eye className="h-4 w-4" />
              Ver nível
            </button>
          ) : (
            <button
              type="button"
              onClick={navigateToLogin}
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.8rem] font-bold uppercase tracking-wide text-[#071D41] transition-transform active:scale-95"
            >
              Entrar
            </button>
          )}
        </div>
      </section>

      <Dialog open={levelOpen} onOpenChange={setLevelOpen}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#071D41]">Nível da conta</DialogTitle>
          </DialogHeader>
          <div className="flex items-start gap-3 rounded-xl bg-[#FFF8DE] p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#FFCD07] text-[#071D41]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="font-bold text-[#071D41]">Sua conta é nível Ouro</p>
              <p className="mt-1 text-sm text-[#4A5568]">
                O nível Ouro libera todos os serviços digitais, como a carteira de documentos e a assinatura
                eletrônica.
              </p>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-[#4A5568]">
            <li className="flex items-center justify-between border-b border-border pb-2">
              <span>Bronze</span>
              <span className="text-xs font-semibold text-[#7A8699]">Dados básicos validados</span>
            </li>
            <li className="flex items-center justify-between border-b border-border pb-2">
              <span>Prata</span>
              <span className="text-xs font-semibold text-[#7A8699]">Biometria ou banco</span>
            </li>
            <li className="flex items-center justify-between">
              <span className="font-semibold text-[#071D41]">Ouro</span>
              <span className="text-xs font-semibold text-[#168821]">Seu nível atual</span>
            </li>
          </ul>
        </DialogContent>
      </Dialog>
    </>
  );
}