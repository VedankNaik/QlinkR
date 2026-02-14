import type { ReactNode } from "react";
import { Header } from "./Header";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-muted/40 lg:h-dvh lg:overflow-hidden">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 lg:min-h-0 lg:overflow-hidden">
        {children}
      </main>
    </div>
  );
}
