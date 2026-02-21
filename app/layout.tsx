import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GreenTrack | Sostenibilidad para PYMES",
  description:
    "Democratizamos la sostenibilidad para PYMES mediante herramientas digitales accesibles, diagnósticos ambientales claros y acompañamiento práctico.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
