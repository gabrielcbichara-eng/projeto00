import { Link, useRouterState } from "@tanstack/react-router";
import { Home, FileText, QrCode, Wallet, Menu } from "lucide-react";

const items = [
  { label: "Início", to: "/", icon: Home, match: (path) => path === "/" },
  { label: "Dados", to: "/dados", icon: FileText, match: (path) => path.startsWith("/dados") },
  { label: "QR Code", to: "/qr", icon: QrCode, center: true, match: (path) => path.startsWith("/qr") },
  { label: "Carteira", to: "/carteira", icon: Wallet, match: (path) => path.startsWith("/carteira") },
  { label: "Menu", to: "/menu", icon: Menu, match: (path) => path.startsWith("/menu") },
];

export default function BottomNav() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex w-full max-w-2xl items-end justify-between px-2">
        {items.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;

          if (item.center) {
            return (
              <Link
                key={item.label}
                to={item.to}
                aria-label={item.label}
                className="-mt-6 flex flex-1 flex-col items-center gap-1 pb-2"
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full bg-[#168821] text-white shadow-lg shadow-[#168821]/30 ring-4 ring-white transition-transform active:scale-95 ${
                    active ? "scale-105" : ""
                  }`}
                >
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <span className="text-[0.68rem] font-semibold text-[#168821]">{item.label}</span>
              </Link>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[0.68rem] font-medium transition-colors ${
                active ? "text-[#1351B4]" : "text-[#7A8699] hover:text-[#1351B4]"
              }`}
            >
              <Icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={active ? 2.2 : 1.8} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}