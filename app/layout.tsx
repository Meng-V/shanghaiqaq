import type { Metadata } from "next"
import { Inter, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Q & Q | Packaging, Paper & Quality Testing Solutions",
  description:
    "Shanghai Q & Q Business Consulting Co. Ltd. supplies testing instruments, packaging materials, AI visual inspection systems, PE-coated paper, and die-making materials for paper, packaging, printing, and quality-control industries.",
  keywords: [
    "paper testing equipment",
    "packaging testing",
    "AI visual inspection",
    "PE-coated paper",
    "die making materials",
    "Shanghai Q & Q",
    "industrial supplier",
  ],
  generator: "v0.app",
}

export const viewport = {
  themeColor: "#172a45",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable} bg-background`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
