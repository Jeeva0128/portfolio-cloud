import type { Metadata, Viewport } from "next"
import { Inter, Archivo } from 'next/font/google'
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import Clarity from "@/components/analytics/Clarity"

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
  title: {
    template: "%s | Jeevanandan K",
    default: "Jeevanandan K | Cloud Engineer Portfolio",
  },
  description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
  keywords: ["Cloud Engineer", "DevOps", "AWS", "Terraform", "Docker", "Kubernetes", "Jeevanandan K", "Portfolio"],
  authors: [{ name: "Jeevanandan K", url: "https://jeevanandan.me" }],
  creator: "Jeevanandan K",
  publisher: "Jeevanandan K",
  category: "technology",
  applicationName: "Jeevanandan Portfolio",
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
        url: "/og-image.png",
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
    images: ["/og-image.png"],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Jeevanandan K",
              jobTitle: "Cloud Engineer",
              url: "https://jeevanandan.me",
              sameAs: [
                "https://github.com/Jeeva0128",
                "https://www.linkedin.com/in/jeevanandan-cloud/"
              ],
              image: "https://jeevanandan.me/img.png",
              description: "Premium cloud engineering portfolio focused on scalable infrastructure, automation, and modern DevOps.",
            }),
          }}
        />
        {children}
        <Toaster />
        <SonnerToaster richColors position="top-center" />
        <Clarity />
      </body>
    </html>
  )
}
