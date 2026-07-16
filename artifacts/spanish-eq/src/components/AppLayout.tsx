import { LayoutProps } from "@/components/ui/layout-props";
import { Navigation } from "./Navigation";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background flex">
      <Navigation />
      
      {/* Main Content Area */}
      <main className="flex-1 md:pl-64 pb-20 md:pb-0 relative max-w-[1600px] mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
