import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Shell from "@/components/Shell";
import PwaRegister from "@/components/PwaRegister";

export const metadata: Metadata = {
  title: "Devoo · gestão de dívidas",
  description: "Organize o que tem a receber e a pagar com a Devoo.",
  manifest: "/manifest.webmanifest",
  applicationName: "Devoo",
  appleWebApp: { capable: true, title: "Devoo", statusBarStyle: "default" },
  icons: {
    icon: [
      { url: "/icons/devoo-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/devoo-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/devoo-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt"><body><PwaRegister /><StoreProvider><Shell>{children}</Shell></StoreProvider></body></html>;
}
