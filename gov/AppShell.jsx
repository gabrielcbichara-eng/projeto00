import GovHeader from "@/components/gov/GovHeader";
import BottomNav from "@/components/gov/BottomNav";

export default function AppShell({ children, showNav = true, showHeader = true }) {
  return (
    <div className={`flex min-h-screen flex-col ${showHeader ? "bg-[#F4F6FA]" : "bg-white"}`}>
      {showHeader && <GovHeader />}
      <main
        className={
          showHeader
            ? "mx-auto w-full max-w-2xl flex-1 px-4 pb-28 pt-4"
            : "mx-auto w-full max-w-2xl flex-1 pb-24"
        }
      >
        {children}
      </main>
      {showNav && <BottomNav />}
    </div>
  );
}