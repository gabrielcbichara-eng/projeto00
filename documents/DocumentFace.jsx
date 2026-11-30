import Emblem from "@/components/documents/Emblem";
import { typeBadge, typeLabel } from "@/lib/documentTypes";

function formatCpf(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  if (!digits) return "—";
  if (digits.length !== 11) return digits;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export default function DocumentFace({ document, className = "" }) {
  const badge = typeBadge(document.category);
  const title = document.title?.trim() || typeLabel(document.category);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#DDEFF7_0%,#A9D8E6_100%)] p-5 shadow-[0_8px_24px_-16px_rgba(7,29,65,0.55)] ring-1 ring-white/60 ${className}`}
    >
      <span className="absolute left-5 top-0 bg-[#FFCD07] px-3 pb-2.5 pt-1 text-[0.6rem] font-extrabold tracking-[0.1em] text-[#071D41] [clip-path:polygon(0_0,100%_0,100%_100%,50%_70%,0_100%)]">
        {badge}
      </span>

      <Emblem className="pointer-events-none absolute -right-1 bottom-1 h-24 w-24 text-[#071D41] opacity-[0.10]" />

      <p className="mt-4 pr-10 text-[1.05rem] font-bold leading-tight text-[#071D41]">{title}</p>
      <p className="mt-1 text-[0.95rem] text-[#1F3B5B]">{document.holder_name}</p>

      <div className="mt-4 space-y-0.5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-[#3D5C7A]">
          {badge === "ID" ? "CPF" : document.category}
        </p>
        <p className="font-mono text-[0.95rem] font-semibold tracking-wide text-[#071D41]">
          {formatCpf(document.document_number)}
        </p>
      </div>
    </div>
  );
}