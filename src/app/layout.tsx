import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "A4Conserv — Wealth Out of Waste | Black Soldier Fly Bioconversion",
  description:
    "A4Conserv Pvt. Ltd. (A4WooW — Conserve to Preserve): Transforming organic waste into high-protein feed, organic frass fertilizer, and BSF oil through Black Soldier Fly bioconversion.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className="h-full antialiased">
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
