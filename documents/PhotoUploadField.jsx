import { useRef, useState } from "react";
import { Camera, Loader2, X } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function PhotoUploadField({ label, hint, value, onChange, onBusyChange }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  const handleFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    onBusyChange?.(true);
    try {
      const { file_uri } = await base44.integrations.Core.UploadPrivateFile({ file });
      setPreview(URL.createObjectURL(file));
      onChange(file_uri);
    } catch {
      setError("Não foi possível enviar a foto. Tente novamente.");
    } finally {
      setUploading(false);
      onBusyChange?.(false);
      event.target.value = "";
    }
  };

  const clear = (event) => {
    event.stopPropagation();
    setPreview("");
    onChange("");
  };

  return (
    <div className="space-y-1.5">
      <span className="block text-[0.8rem] font-semibold text-[#0C326F]">
        {label}
        {hint && <span className="ml-1 font-normal text-muted-foreground">({hint})</span>}
      </span>

      <div className="relative">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#C3CCDB] bg-[#F7F9FC] text-[#5A6679] transition-colors hover:border-[#1351B4] hover:bg-[#EDF2FB]"
        >
          {preview ? (
            <img src={preview} alt={`Foto — ${label}`} className="h-full w-full object-cover" />
          ) : uploading ? (
            <Loader2 className="h-5 w-5 animate-spin text-[#1351B4]" />
          ) : (
            <span className="flex flex-col items-center gap-1 text-[0.75rem] font-semibold">
              <Camera className="h-5 w-5" />
              Enviar foto
            </span>
          )}
        </button>

        {preview && !uploading && (
          <button
            type="button"
            onClick={clear}
            aria-label={`Remover foto — ${label}`}
            className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-[#B3261E] shadow-sm"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFile}
          aria-label={`Foto — ${label}`}
        />
      </div>

      {error && <p className="text-[0.72rem] font-medium text-[#B3261E]">{error}</p>}
      {!error && value && <p className="text-[0.72rem] font-medium text-[#168821]">Foto enviada</p>}
    </div>
  );
}