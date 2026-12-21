import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Canil Foster",
  description:
    "Criação especializada de pastores-alemães para proteção e guarda pessoal, acolhimento e adoção responsável de animais.",
  icons: {
    icon: "/brand/logo-symbol.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
