import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import Shell from "@/components/Shell";
export const metadata: Metadata = { title: "Devoo · gestão de dívidas", description: "Organize o que tem a receber e a pagar com a Devoo." };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="pt"><body><StoreProvider><Shell>{children}</Shell></StoreProvider></body></html>;
}
