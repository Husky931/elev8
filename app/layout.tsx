import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'elev8',
  description: 'ELEV8 Productions - Engaging experiences for the next-gen global generation',
  icons: {
    icon: '/assets/logo-Bo3Eh-NI.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
