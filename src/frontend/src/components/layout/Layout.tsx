import { Toaster } from "@/components/ui/sonner";
import type { ReactNode } from "react";
import { MobileMenu } from "./MobileMenu";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 flex-col fixed inset-y-0 z-40">
        <Sidebar />
      </aside>

      {/* Main content area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-card border-b border-border shadow-card">
          <span className="font-display text-xl text-accent italic">
            Aks-e-bilkees
          </span>
          <MobileMenu />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">{children}</main>

        {/* Footer */}
        <footer className="bg-card border-t border-border px-6 py-4 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors duration-200"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </footer>
      </div>
      <Toaster richColors position="top-right" />
    </div>
  );
}
