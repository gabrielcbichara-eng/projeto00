import { Search } from "lucide-react";

export default function SearchBar({ value, onChange, placeholder = "Encontre serviços públicos no gov.br" }) {
  return (
    <div className="relative">
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label="Buscar serviços"
        className="h-12 w-full rounded-xl border border-[#D5DCE8] bg-white pl-4 pr-12 text-[0.95rem] text-[#071D41] shadow-sm outline-none transition-shadow placeholder:text-[#8A94A6] focus:border-[#1351B4] focus:ring-2 focus:ring-[#1351B4]/20"
      />
      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#1351B4]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  );
}