import { Link } from "@tanstack/react-router";
import { ChevronRight, Wallet, PlusCircle, ShieldCheck, IdCard, Menu as MenuIcon } from "lucide-react";

const services = [
  {
    label: "Carteira de documentos",
    to: "/carteira",
    icon: Wallet,
  },
  {
    label: "Adicionar documento",
    to: "/carteira/novo",
    icon: PlusCircle,
    tag: "NOVO",
  },
  {
    label: "Gerar código de acesso",
    to: "/qr",
    icon: ShieldCheck,
  },
  {
    label: "Meus dados",
    to: "/dados",
    icon: IdCard,
  },
  {
    label: "Menu",
    to: "/menu",
    icon: MenuIcon,
  },
];

export default function ServicesCard({ query = "" }) {
  const term = query.trim().toLowerCase();
  const visible = services.filter((service) => service.label.toLowerCase().includes(term));

  return (
    <section className="mt-6">
      <h2 className="mb-2 px-1 text-[1.05rem] font-bold text-[#071D41]">Serviços</h2>
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
        {visible.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-muted-foreground">
            Nenhum serviço encontrado para “{query}”.
          </p>
        ) : (
          visible.map((service, index) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.label}
                to={service.to}
                className={`flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-[#F7F9FC] ${
                  index > 0 ? "border-t border-[#EDF0F5]" : ""
                }`}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EEF3FB] text-[#1351B4]">
                  <Icon className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.8} />
                </span>
                <span className="flex flex-1 items-center gap-2 text-[0.95rem] font-semibold text-[#0C326F]">
                  {service.label}
                  {service.tag && (
                    <span className="rounded-full bg-[#168821] px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-white">
                      {service.tag}
                    </span>
                  )}
                </span>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#9AA5B5]" />
              </Link>
            );
          })
        )}
      </div>
    </section>
  );
}