// src/app/layout.tsx

import "./globals.css"
import type { ReactNode } from "react"

export const metadata = {
  title: "SavePot",
  description: "Community savings and peer loans platform",
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}