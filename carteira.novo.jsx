import { useState } from "react";
import { createFileRoute, useNavigate, useRouteContext } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import PageHeader from "@/components/gov/PageHeader";
import DocumentForm from "@/components/documents/DocumentForm";
import { typeLabel } from "@/lib/documentTypes";

export const Route = createFileRoute("/_authed/carteira/novo")({
  head: () => ({ meta: [{ title: "Adicionar documento — gov.br" }] }),
  component: NewDocumentPage,
});

function NewDocumentPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useRouteContext({ from: "/_authed" });
  const [values, setValues] = useState({
    category: "RG",
    holder_name: user?.full_name ?? "",
    document_number: "",
    issuer: "",
    issued_on: "",
    expires_on: "",
    notes: "",
    front_photo: "",
    back_photo: "",
    extra_photo: "",
    qr_photo: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!values.holder_name.trim()) {
      setError("Informe o nome que aparece no documento.");
      return;
    }
    if (!values.document_number.trim()) {
      setError("Informe o número do documento.");
      return;
    }

    setSubmitting(true);
    try {
      await base44.entities.WalletDocument.create({
        title: typeLabel(values.category),
        category: values.category,
        holder_name: values.holder_name.trim(),
        document_number: values.document_number.trim(),
        issuer: values.issuer.trim(),
        issued_on: values.issued_on || undefined,
        expires_on: values.expires_on || undefined,
        notes: values.notes.trim(),
        front_photo: values.front_photo || undefined,
        back_photo: values.back_photo || undefined,
        extra_photo: values.extra_photo || undefined,
        qr_photo: values.qr_photo || undefined,
      });
      await queryClient.invalidateQueries({ queryKey: ["wallet-documents"] });
      navigate({ to: "/carteira" });
    } catch {
      setError("Não foi possível salvar o documento. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title="Adicionar documento" backTo="/carteira" />
      <p className="mb-4 text-sm text-[#4A5568]">
        Os dados ficam na sua carteira digital e só você tem acesso a eles.
      </p>
      <DocumentForm
        values={values}
        onChange={setValues}
        onSubmit={handleSubmit}
        submitting={submitting}
        error={error}
      />
    </>
  );
}