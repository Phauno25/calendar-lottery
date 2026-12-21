import type { Metadata } from "next"
import { Cormorant_Garamond, Manrope } from "next/font/google"
import { messages } from "@/i18n/es"
import "./globals.css"

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display-face",
  weight: ["500", "600", "700"],
})

const uiFont = Manrope({
  subsets: ["latin"],
  variable: "--font-ui-face",
})

export const metadata: Metadata = {
  title: messages.metadata.title,
  description: messages.metadata.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang={messages.locale}
      className={`${uiFont.variable} ${displayFont.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  )
}
