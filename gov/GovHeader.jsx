import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, User as UserIcon } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import GovLogo from "@/components/gov/GovLogo";

function initials(name) {
  if (!name) return "";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function GovHeader() {
  const { user, isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white">
      <div className="mx-auto flex h-14 w-full max-w-2xl items-center justify-between px-4">
        <Link to="/" aria-label="Página inicial do gov.br" className="flex items-center">
          <GovLogo />
        </Link>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setNotificationsOpen(true)}
            aria-label="Notificações"
            className="relative grid h-10 w-10 place-items-center rounded-full text-[#1351B4] transition-colors hover:bg-[#EEF3FB]"
          >
            <Bell className="h-5 w-5" strokeWidth={1.8} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#168821] ring-2 ring-white" />
          </button>

          {isLoadingAuth ? (
            <span className="h-9 w-9 rounded-full bg-muted" aria-hidden="true" />
          ) : isAuthenticated ? (
            <Link
              to="/menu"
              aria-label="Sua conta"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#E3EBF7] text-xs font-bold text-[#1351B4]"
            >
              {initials(user?.full_name) || <UserIcon className="h-4 w-4" />}
            </Link>
          ) : (
            <button
              type="button"
              onClick={navigateToLogin}
              className="rounded-full bg-[#1351B4] px-3.5 py-2 text-xs font-bold uppercase tracking-wide text-white"
            >
              Entrar
            </button>
          )}
        </div>
      </div>

      <Dialog open={notificationsOpen} onOpenChange={setNotificationsOpen}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-[#071D41]">Notificações</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-[#EEF3FB] text-[#1351B4]">
              <UserIcon className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold text-[#071D41]">Tudo em dia por aqui</p>
            <p className="max-w-[15rem] text-sm text-muted-foreground">
              Você não tem notificações novas neste momento.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}