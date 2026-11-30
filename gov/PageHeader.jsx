import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export default function PageHeader({ title, backTo = "/" }) {
  return (
    <div className="sticky top-14 z-20 -mx-4 mb-4 bg-[#0C326F]">
      <div className="mx-auto flex h-14 w-full max-w-2xl items-center gap-2 px-2">
        <Link
          to={backTo}
          aria-label="Voltar"
          className="grid h-10 w-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <h1 className="flex-1 truncate pr-10 text-center text-[0.95rem] font-semibold text-white">{title}</h1>
      </div>
    </div>
  );
}