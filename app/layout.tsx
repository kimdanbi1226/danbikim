import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:{default:"DANBI KIM",template:"%s | DANBI KIM"},description:"Personal website and portfolio"};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {return <html lang="ko"><body>{children}</body></html>;}
