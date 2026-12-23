import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Hydraulik Płońsk | Kompleksowe Instalacje – ThermoArt",
 description: "Instalacje wodno-kanalizacyjne, ogrzewanie podłogowe, kotły gazowe i pompy ciepła w Płońsku i okolicach.",
};
export default function RootLayout({ children }: LayoutProps<"/">) { return <html lang="pl"><body>{children}</body></html>; }
