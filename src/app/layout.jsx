import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavMenu from "@/sections/NavMenu/NavMenu";

export const metadata = {
  title: "DEAD - Agency Studio",
  description: "A Offical Website for DEAD - Agency Studio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NavMenu />
        {children}
      </body>
    </html>
  );
}
