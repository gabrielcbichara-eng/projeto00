import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate, useParams } from "@tanstack/react-router";
import { Camera, FileText, MoreVertical, Trash2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import DocumentViewer from "@/components/documents/DocumentViewer";
import DocumentPhotosDialog from "@/components/documents/DocumentPhotosDialog";
import { formatDateBR, typeLabel } from "@/lib/documentTypes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/_authed/carteira/$documentId")({
  head: () => ({ meta: [{ title: "Documento — gov.br" }] }),
  component: DocumentDetailPage,
});

function DocumentDetailPage() {
  const { documentId } = useParams({ from: "/_authed/carteira/$documentId" });
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [photosOpen, setPhotosOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { data: document, isLoading } = useQuery({
    queryKey: ["wallet-document", documentId],
    queryFn: () => base44.entities.WalletDocument.get(documentId),
  });

  const { data: photos } = useQuery({
    queryKey: ["wallet-document-photos", documentId],
    enabled: Boolean(document),
    queryFn: async () => {
      const sign = async (fileUri) =>
        fileUri ? (await base44.integrations.Core.CreateFileSignedUrl({ file_uri: fileUri })).signed_url : "";
      return {
        front: await sign(document.front_photo),
        back: await sign(document.back_photo),
        extra: await sign(document.extra_photo),
        qr: await sign(document.qr_photo),
      };
    },
  });

  const handleDelete = async () => {
    await base44.entities.WalletDocument.delete(documentId);
    queryClient.removeQueries({ queryKey: ["wallet-document", documentId] });
    queryClient.removeQueries({ queryKey: ["wallet-document-photos", documentId] });
    await queryClient.invalidateQueries({ queryKey: ["wallet-documents"] });
    navigate({ to: "/carteira" });
  };

  const rows = document
    ? [
        { label: "Tipo", value: typeLabel(document.category) },
        { label: "Nome", value: document.holder_name },
        { label: "Número", value: document.document_number },
        { label: "Órgão emissor", value: document.issuer },
        { label: "Emissão", value: formatDateBR(document.issued_on) },
        { label: "Validade", value: formatDateBR(document.expires_on) },
        { label: "Observações", value: document.notes },
      ].filter((row) => row.value)
    : [];

  const waitingPhotos =
    Boolean(document?.front_photo || document?.back_photo || document?.extra_photo || document?.qr_photo) &&
    !photos;

  if (isLoading || waitingPhotos) {
    return (
      <div className="px-4 py-6">
        <div className="h-72 animate-pulse rounded-2xl bg-[#F4F6FA]" />
      </div>
    );
  }

  if (!document) {
    return (
      <div className="px-4 py-16 text-center">
        <p className="text-sm text-muted-foreground">Não encontramos este documento na sua carteira.</p>
        <Link to="/carteira" className="mt-4 inline-block text-sm font-bold text-[#1351B4]">
          Voltar para a carteira
        </Link>
      </div>
    );
  }

  const badge = document.category === "RG" ? "Documento de identificação" : typeLabel(document.category);

  const menu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Mais opções"
          className="grid h-10 w-10 place-items-center rounded-xl bg-[#168821] text-white shadow-sm transition-colors hover:bg-[#12691A]"
        >
          <MoreVertical className="h-5 w-5" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60 rounded-xl">
        <DropdownMenuItem onClick={() => setDetailsOpen(true)}>
          <FileText className="mr-2 h-4 w-4" />
          Ver dados do documento
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setPhotosOpen(true)}>
          <Camera className="mr-2 h-4 w-4" />
          Editar fotos
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => setDeleteOpen(true)}
          className="text-[#B3261E] focus:text-[#B3261E]"
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Remover documento
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <DocumentViewer document={document} photos={photos ?? {}} badge={badge} menu={menu} />

      {photosOpen && (
        <DocumentPhotosDialog document={document} open={photosOpen} onOpenChange={setPhotosOpen} />
      )}

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Dados do documento</DialogTitle>
          </DialogHeader>
          <div className="overflow-hidden rounded-xl border border-border">
            {rows.map((row, index) => (
              <div
                key={row.label}
                className={`flex items-start justify-between gap-4 px-4 py-3 ${
                  index > 0 ? "border-t border-[#EDF0F5]" : ""
                }`}
              >
                <span className="text-[0.8rem] font-medium text-muted-foreground">{row.label}</span>
                <span className="max-w-[60%] text-right text-[0.9rem] font-semibold text-[#071D41]">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="max-w-sm rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Remover este documento?</AlertDialogTitle>
            <AlertDialogDescription>
              Ele será excluído da sua carteira digital. Esta ação não pode ser desfeita.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-full">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="rounded-full bg-[#B3261E] text-white hover:bg-[#8C1D17]"
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}