import { useState } from "react";
import { DOCUMENT_TYPES } from "@/lib/documentTypes";
import PhotoUploadField from "@/components/documents/PhotoUploadField";

const inputClass =
  "h-12 w-full rounded-xl border border-[#D5DCE8] bg-white px-4 text-[0.95rem] text-[#071D41] outline-none transition-shadow placeholder:text-[#8A94A6] focus:border-[#1351B4] focus:ring-2 focus:ring-[#1351B4]/20";

function Field({ label, htmlFor, children, hint }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-[0.8rem] font-semibold text-[#0C326F]">
        {label}
      </label>
      {children}
      {hint && <p className="text-[0.72rem] text-muted-foreground">{hint}</p>}
    </div>
  );
}

export default function DocumentForm({ values, onChange, onSubmit, submitting, error }) {
  const [busyFields, setBusyFields] = useState({});
  const set = (field) => (event) => onChange({ ...values, [field]: event.target.value });
  const setPhoto = (field) => (fileUri) => onChange((prev) => ({ ...prev, [field]: fileUri }));
  const markBusy = (field) => (busy) => setBusyFields((prev) => ({ ...prev, [field]: busy }));
  const uploadingPhotos = Object.values(busyFields).some(Boolean);

  const handleSubmit = (event) => {
    if (uploadingPhotos) {
      event.preventDefault();
      return;
    }
    onSubmit(event);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm">
        <Field label="Tipo de documento" htmlFor="category">
          <select id="category" value={values.category} onChange={set("category")} className={inputClass}>
            {DOCUMENT_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Nome no documento" htmlFor="holder_name">
          <input
            id="holder_name"
            value={values.holder_name}
            onChange={set("holder_name")}
            placeholder="Como aparece no documento"
            className={inputClass}
            autoComplete="name"
          />
        </Field>

        <Field label="Número do documento" htmlFor="document_number">
          <input
            id="document_number"
            value={values.document_number}
            onChange={set("document_number")}
            placeholder="000.000.000-00"
            className={inputClass}
          />
        </Field>

        <Field label="Órgão emissor" htmlFor="issuer" hint="Opcional">
          <input
            id="issuer"
            value={values.issuer}
            onChange={set("issuer")}
            placeholder="Ex.: SSP/DF"
            className={inputClass}
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Emissão" htmlFor="issued_on">
            <input id="issued_on" type="date" value={values.issued_on} onChange={set("issued_on")} className={inputClass} />
          </Field>
          <Field label="Validade" htmlFor="expires_on">
            <input
              id="expires_on"
              type="date"
              value={values.expires_on}
              onChange={set("expires_on")}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Observações" htmlFor="notes" hint="Opcional">
          <textarea
            id="notes"
            value={values.notes}
            onChange={set("notes")}
            rows={3}
            placeholder="Informações adicionais sobre o documento"
            className="w-full rounded-xl border border-[#D5DCE8] bg-white px-4 py-3 text-[0.95rem] text-[#071D41] outline-none transition-shadow placeholder:text-[#8A94A6] focus:border-[#1351B4] focus:ring-2 focus:ring-[#1351B4]/20"
          />
        </Field>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-white p-4 shadow-sm">
        <div>
          <h2 className="text-[0.9rem] font-bold text-[#0C326F]">Fotos do documento</h2>
          <p className="text-[0.75rem] text-muted-foreground">
            Opcional: anexe as fotos do documento — frente, verso, outra foto e o QR code.
          </p>
        </div>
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
      </div>

      {error && (
        <p className="rounded-xl bg-[#FDECEC] px-4 py-3 text-sm font-medium text-[#B3261E]" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting || uploadingPhotos}
        className="h-12 w-full rounded-full bg-[#1351B4] text-[0.95rem] font-bold text-white transition-colors hover:bg-[#0C326F] disabled:opacity-60"
      >
        {submitting ? "Salvando..." : uploadingPhotos ? "Enviando fotos..." : "Salvar documento"}
      </button>
    </form>
  );
}