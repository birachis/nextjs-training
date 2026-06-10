import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import Navbar from "../components/Navbar"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "FreelanceHub — Find Your Next Project",
  description: "Discover freelance jobs and connect with clients on FreelanceHub.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200/80 bg-white/60 py-8 text-center text-sm text-slate-500 backdrop-blur-sm">
          <p>
            FreelanceHub &copy; {new Date().getFullYear()} — All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  )
}
