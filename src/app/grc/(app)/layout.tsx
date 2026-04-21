import { GrcSidebar } from "@/components/grc/GrcSidebar";
import { GrcTopBar } from "@/components/grc/GrcTopBar";
import { GrcAuthProvider } from "@/lib/grc/auth-context";
import { GlobalSearch } from "@/components/grc/GlobalSearch";
import { ThemeProvider } from "@/components/grc/ThemeProvider";

export default function GrcAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <GrcAuthProvider>
      <ThemeProvider>
        <div className="fixed inset-0 z-40 flex bg-background">
          <GrcSidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <GrcTopBar />
            <main className="flex-1 overflow-y-auto p-6">{children}</main>
          </div>
        </div>
        <GlobalSearch />
      </ThemeProvider>
    </GrcAuthProvider>
  );
}
