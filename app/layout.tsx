import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { StateProvider } from "@/context/state-context"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GridBackground } from "@/components/grid-background"
import { LightSweep } from "@/components/light-sweep"

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "700", "900"],
})
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://greenervigil.dev"),
  title: {
    default: "Daniel Greener-Vigil - Software Engineer & Tech Lead",
    template: "%s | Daniel Greener-Vigil",
  },
  description:
    "Portfolio of Daniel Greener-Vigil, an experienced Software Engineer, Tech Lead, and Mentor with 10+ years of experience in full-stack development, React, Node.js, and modern web technologies.",
  authors: [{ name: "Daniel Greener-Vigil", url: "https://greenervigil.dev" }],
  creator: "Daniel Greener-Vigil",
  publisher: "Daniel Greener-Vigil",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://greenervigil.dev",
    title: "Daniel Greener-Vigil - Software Engineer & Tech Lead",
    description:
      "Portfolio of Daniel Greener-Vigil, an experienced Software Engineer, Tech Lead, and Mentor with 10+ years of experience in full-stack development.",
    siteName: "Daniel Greener-Vigil Portfolio",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 547,
        alt: "Daniel Greener-Vigil - Software Engineer & Tech Lead",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Greener-Vigil - Software Engineer & Tech Lead",
    description:
      "Portfolio of Daniel Greener-Vigil, an experienced Software Engineer, Tech Lead, and Mentor with 10+ years of experience in full-stack development.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={`${orbitron.variable} ${inter.variable} ${jetbrainsMono.variable} bg-black text-cyan-100`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <StateProvider>
            <GridBackground />
            <LightSweep />
            <Navigation />
            {/* The skip link in Navigation targets this. Every page renders its own <main>. */}
            <div id="main-content">{children}</div>
            <Footer />
          </StateProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
