'use client'

import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { usePathname } from "next/navigation"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider.jsx"
import SiteHeader from "@/components/site-header.jsx"
import { Toaster } from "@/components/ui/toaster"

export default function RootLayout({
  children,
}) {
  const pathname = usePathname()
  const hideHeader = pathname === '/login' || pathname === '/signup'

  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}>
      <body className="font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {!hideHeader && <SiteHeader />}
          <Suspense fallback={null}>{children}</Suspense>
          <Analytics />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
