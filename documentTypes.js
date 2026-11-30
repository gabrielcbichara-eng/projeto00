export const DOCUMENT_TYPES = [
  { value: "RG", label: "Carteira de Identidade", badge: "ID" },
  { value: "CPF", label: "CPF", badge: "CPF" },
  { value: "CNH", label: "Carteira Nacional de Habilitação", badge: "CNH" },
  { value: "Título de Eleitor", label: "Título de Eleitor", badge: "TE" },
  { value: "CTPS", label: "Carteira de Trabalho", badge: "CTPS" },
  { value: "Certidão", label: "Certidão", badge: "CERT" },
  { value: "Passaporte", label: "Passaporte", badge: "PASS" },
  { value: "Outro", label: "Outro documento", badge: "DOC" },
];

export const TYPE_META = Object.fromEntries(DOCUMENT_TYPES.map((type) => [type.value, type]));

export function typeLabel(value) {
  return TYPE_META[value]?.label ?? "Documento";
}

export function typeBadge(value) {
  return TYPE_META[value]?.badge ?? "DOC";
}

export function formatDateBR(value) {
  if (!value) return "";
  const [year, month, day] = String(value).slice(0, 10).split("-");
  if (!year || !month || !day) return String(value);
  return `${day}/${month}/${year}`;
}