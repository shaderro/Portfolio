"use client";

import { Header } from "@/components/layout/Header";
import { CaseImageLoading } from "@/components/layout/CaseImageLoading";
import { LanguageProvider } from "@/contexts/LanguageContext";
import type { Locale } from "@/data/site";

export function AppShell({
  children,
  initialLocale,
}: {
  children: React.ReactNode;
  initialLocale: Locale;
}) {
  return (
    <LanguageProvider initialLocale={initialLocale}>
      <Header />
      <CaseImageLoading />
      <main className="flex-1">{children}</main>
    </LanguageProvider>
  );
}
