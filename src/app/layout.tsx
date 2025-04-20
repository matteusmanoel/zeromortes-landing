// src/app/layout.tsx
import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "ZeroMortes",
  description:
    "Sua fonte confiável de informações sobre segurança e prevenção no trânsito.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-light text-dark font-sans scroll-smooth">
        {children}
      </body>
    </html>
  );
}
