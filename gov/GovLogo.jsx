const LOGO_URL =
  "https://base44.app/api/apps/6b0dc62f7e27696bb6496ca7/files/mp/public/6b0dc62f7e27696bb6496ca7/1103b8bc5208f3bfe6a34a1fbea617ea_govbr-logo.png";

export default function GovLogo({ className = "" }) {
  return <img src={LOGO_URL} alt="gov.br" className={`h-7 w-auto select-none ${className}`} />;
}