import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "IA na Prática para Iniciantes | Aprenda Inteligência Artificial do Zero",
  description:
    "Curso online para aprender Inteligência Artificial do zero e usar ferramentas como ChatGPT, Claude, Gemini, IA para imagens, produtividade e automações no trabalho e no dia a dia.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
