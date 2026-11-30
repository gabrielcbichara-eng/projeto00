import { useMemo, useState } from "react";
import { createFileRoute, useRouteContext } from "@tanstack/react-router";
import { Check, Copy, QrCode } from "lucide-react";
import PageHeader from "@/components/gov/PageHeader";

export const Route = createFileRoute("/_authed/qr")({
  head: () => ({ meta: [{ title: "Código de acesso — gov.br" }] }),
  component: AccessCodePage,
});

function buildCode(seed) {
  const source = String(seed ?? "govbr");
  let hash = 0;
  for (let index = 0; index < source.length; index += 1) {
    hash = (hash * 31 + source.charCodeAt(index)) % 99999991;
  }
  const digits = String(hash).padStart(8, "0");
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const block1 = digits.slice(0, 4);
  const block2 = digits.slice(4, 8);
  const block3 =
    letters[hash % 24] +
    letters[Math.floor(hash / 7) % 24] +
    letters[Math.floor(hash / 11) % 24] +
    letters[Math.floor(hash / 13) % 24];
  return `${block1}-${block2}-${block3}`;
}

function AccessCodePage() {
  const { user } = useRouteContext({ from: "/_authed" });
  const code = useMemo(() => buildCode(user?.id ?? user?.email), [user?.id, user?.email]);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageHeader title="Código de acesso" />

      <div className="rounded-2xl border border-border bg-white p-6 text-center shadow-sm">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#E7F4E9] text-[#168821]">
          <QrCode className="h-7 w-7" strokeWidth={1.7} />
        </span>
        <p className="mt-4 text-base font-bold text-[#071D41]">Apresente este código no atendimento</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Ele identifica você em um posto de atendimento presencial do gov.br.
        </p>

        <p className="mt-6 select-all font-mono text-2xl font-bold tracking-[0.12em] text-[#0C326F]">{code}</p>

        <button
          type="button"
          onClick={handleCopy}
          className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#1351B4] px-6 text-[0.9rem] font-bold text-white transition-colors hover:bg-[#0C326F]"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? "Código copiado" : "Copiar código"}
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-border bg-white p-4">
        <p className="text-[0.85rem] font-semibold text-[#0C326F]">Como usar</p>
        <ol className="mt-2 space-y-1.5 text-sm text-[#4A5568]">
          <li>1. Informe o código ao atendente junto com um documento com foto.</li>
          <li>2. Confirme seus dados na tela do atendimento.</li>
          <li>3. O código é pessoal e não deve ser compartilhado.</li>
        </ol>
      </div>
    </>
  );
}