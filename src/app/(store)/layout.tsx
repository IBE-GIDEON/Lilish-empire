import type { Metadata } from "next";
import { MobileShell } from "@/components/mobile-shell";
import { AppProviders } from "@/components/providers/app-providers";

export const metadata: Metadata = {
  title: "Lilish Beauty Empire Store — Wigs, Hair & Beauty Essentials",
  description:
    "Shop luxury wigs, lace frontals, closures, bundles, and beauty essentials from Lilish Beauty Empire in Port Harcourt — delivered across Nigeria.",
};

export default function StoreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="store-shell min-h-[100dvh] w-full overflow-x-clip bg-app text-ink">
      <AppProviders>
        <MobileShell>{children}</MobileShell>
      </AppProviders>
    </div>
  );
}
