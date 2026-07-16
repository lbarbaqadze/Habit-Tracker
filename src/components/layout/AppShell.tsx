"use client";

import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { PersistGate } from "./PersistGate";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen">
      <Sidebar />
      <main className="relative z-10 flex-1 overflow-y-auto p-3 pb-20 lg:p-5 lg:pb-5">
        <PersistGate>{children}</PersistGate>
      </main>
      <MobileNav />
    </div>
  );
}
