import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "Rick & Morty App by Charly",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-100 min-h-screen">
        <header className="bg-black text-white p-4 text-center text-xl font-bold">
          Rick & Morty Characters
        </header>

        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
