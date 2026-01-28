
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/contexts/theme-context"
import { ChatProvider } from "@/contexts/chat-context"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"
import QueryProvider from "@/contexts/QueryProvider";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ChatApp",
  description: "A modern chat application",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined" rel="stylesheet" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <QueryProvider>
            <ChatProvider>
              {children}
            </ChatProvider>
          </QueryProvider>
        </ThemeProvider>
        <Analytics />
        <Toaster position="top-right" />
      </body>
    </html>
  )
}
