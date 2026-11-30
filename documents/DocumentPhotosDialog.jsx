import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import PhotoUploadField from "@/components/documents/PhotoUploadField";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function DocumentPhotosDialog({ document, open, onOpenChange }) {
  const queryClient = useQueryClient();
  const [values, setValues] = useState({
    front_photo: document.front_photo ?? "",
    back_photo: document.back_photo ?? "",
    extra_photo: document.extra_photo ?? "",
    qr_photo: document.qr_photo ?? "",
  });
  const [busyFields, setBusyFields] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const uploading = Object.values(busyFields).some(Boolean);

  const setPhoto = (field) => (fileUri) => setValues((prev) => ({ ...prev, [field]: fileUri }));
  const markBusy = (field) => (busy) => setBusyFields((prev) => ({ ...prev, [field]: busy }));

  const handleSave = async () => {
    if (uploading) return;
    setError("");
    setSaving(true);
    try {
      await base44.entities.WalletDocument.update(document.id, {
        front_photo: values.front_photo || undefined,
        back_photo: values.back_photo || undefined,
        extra_photo: values.extra_photo || undefined,
        qr_photo: values.qr_photo || undefined,
      });
      await queryClient.invalidateQueries({ queryKey: ["wallet-document", document.id] });
      await queryClient.invalidateQueries({ queryKey: ["wallet-document-photos", document.id] });
      onOpenChange(false);
    } catch {
      setError("Não foi possível salvar as fotos. Tente novamente.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>Fotos do documento</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3">
          <PhotoUploadField
            label="Frente"
            value={values.front_photo}
            onChange={setPhoto("front_photo")}
            onBusyChange={markBusy("front_photo")}
          />
          <PhotoUploadField
            label="Verso"
            value={values.back_photo}
            onChange={setPhoto("back_photo")}
            onBusyChange={markBusy("back_photo")}
          />
          <PhotoUploadField
            label="Outra foto"
            value={values.extra_photo}
            onChange={setPhoto("extra_photo")}
            onBusyChange={markBusy("extra_photo")}
          />
          <PhotoUploadField
            label="QR code"
            value={values.qr_photo}
            onChange={setPhoto("qr_photo")}
            onBusyChange={markBusy("qr_photo")}
          />
        </div>

        {error && <p className="text-sm font-medium text-[#B3261E]">{error}</p>}

        <button
          type="button"
          onClick={handleSave}
          disabled={saving || uploading}
          className="h-11 w-full rounded-full bg-[#1351B4] text-[0.9rem] font-bold text-white transition-colors hover:bg-[#0C326F] disabled:opacity-60"
        >
          {saving ? "Salvando..." : uploading ? "Enviando fotos..." : "Salvar fotos"}
        </button>
      </DialogContent>
    </Dialog>
  );
}