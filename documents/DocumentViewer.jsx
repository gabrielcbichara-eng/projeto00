import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import GovLogo from "@/components/gov/GovLogo";
import DocumentFace from "@/components/documents/DocumentFace";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function DocumentViewer({ document, photos = {}, badge, menu }) {
  const pages = [
    { key: "front", src: photos.front, alt: "Frente do documento" },
    { key: "back", src: photos.back, alt: "Verso do documento" },
    { key: "extra", src: photos.extra, alt: "Outra foto do documento" },
    { key: "qr", src: photos.qr, alt: "QR code do documento" },
  ].filter((page) => page.src);

  if (pages.length === 0) pages.push({ key: "face" });

  const [index, setIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const page = pages[Math.min(index, pages.length - 1)];
  const rotation = index === 0 ? document.photo_rotation ?? 0 : 0;
  const imageStyle = rotation ? { transform: `rotate(${rotation}deg)` } : undefined;
  const imageClass =
    rotation % 180 !== 0
      ? "max-h-[58vh] max-w-[58vh] rounded-lg object-contain"
      : "max-h-[58vh] w-full rounded-lg object-contain";

  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-4 py-3">
        <Link to="/carteira" aria-label="Ir para a carteira">
          <GovLogo className="h-6" />
        </Link>
        <Link
          to="/carteira"
          aria-label="Fechar documento"
          className="grid h-9 w-9 place-items-center rounded-lg text-[#1351B4] transition-colors hover:bg-[#EDF2FB]"
        >
          <X className="h-6 w-6" strokeWidth={2.4} />
        </Link>
      </header>

      <div className="bg-[#FFE800] px-4 py-1.5 text-center text-[0.72rem] font-bold uppercase tracking-[0.06em] text-[#1F2A37]">
        {badge}
      </div>

      <div className="flex min-h-[58vh] items-center justify-center px-4 py-4">
        {page.src ? (
          <img src={page.src} alt={page.alt} className={imageClass} style={imageStyle} />
        ) : (
          <DocumentFace document={document} />
        )}
      </div>

      <div className="flex items-center justify-between gap-2 px-4 py-2">
        <button
          type="button"
          onClick={() => page.src && setZoomOpen(true)}
          disabled={!page.src}
          aria-label="Ampliar documento"
          className="grid h-10 w-10 place-items-center rounded-xl border border-[#E1E6EF] bg-white text-[#5A6679] transition-colors hover:bg-[#F4F6FA] disabled:opacity-40"
        >
          <ZoomIn className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIndex(index - 1)}
            disabled={index === 0}
            aria-label="Página anterior"
            className="grid h-8 w-8 place-items-center rounded-lg text-[#5A6679] disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5">
            {pages.map((item, i) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Página ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  i === index ? "bg-[#1351B4]" : "border border-[#9AA6B8]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIndex(index + 1)}
            disabled={index === pages.length - 1}
            aria-label="Próxima página"
            className="grid h-8 w-8 place-items-center rounded-lg text-[#5A6679] disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {menu}
      </div>

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl border-none bg-black/95 p-2">
          <img
            src={page.src}
            alt={page.alt}
            className="max-h-[85vh] max-w-full object-contain"
            style={imageStyle}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}