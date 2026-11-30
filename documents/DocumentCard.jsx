import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import DocumentFace from "@/components/documents/DocumentFace";

export default function DocumentCard({ document }) {
  return (
    <Link
      to="/carteira/$documentId"
      params={{ documentId: document.id }}
      className="group relative block transition-transform active:scale-[0.99]"
    >
      <DocumentFace document={document} className="pr-12" />
      <ChevronRight className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#071D41]/40 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}