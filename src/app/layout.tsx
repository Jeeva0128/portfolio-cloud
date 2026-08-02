import type { Metadata } from "next"
import { Inter, Archivo } from 'next/font/google'
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Jeeva — Aspiring Cloud Engineer",
  description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/apple-touch-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${archivo.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  )
}
