export default function Emblem({ className = "" }) {
  return (
    <svg
      viewBox="0 0 100 120"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      <path d="M50 6 90 20v40c0 26-18 43-40 54C28 103 10 86 10 60V20L50 6Z" />
      <path d="M50 26 58 46l21 2-16 14 5 21-18-11-18 11 5-21-16-14 21-2 8-20Z" strokeLinejoin="round" />
      <path d="M24 100h52" strokeLinecap="round" />
    </svg>
  );
}