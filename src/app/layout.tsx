import type { Metadata, Viewport } from "next"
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
  metadataBase: new URL("https://jeevanandan.me"),
  title: "Jeevanandan K | Cloud Engineer Portfolio",
  description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jeevanandan K | Cloud Engineer Portfolio",
    description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
    url: "https://jeevanandan.me",
    siteName: "Jeevanandan K",
    images: [
      {
        url: "/img.png",
        width: 1200,
        height: 630,
        alt: "Jeevanandan - Cloud Engineering Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jeevanandan K | Cloud Engineer Portfolio",
    description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
    images: ["/img.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#050505",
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
