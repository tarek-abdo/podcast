import type { Metadata } from 'next'
import { Inter, Lexend } from 'next/font/google'
import './globals.css'
import { Player } from '@/components/Player';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})
const lexend = Lexend({ 
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-lexend',
})

export const metadata: Metadata = {
  title: 'Podcastr',
  description: 'A modern podcast web application that allows users to browse and play episodes. It features a list of latest releases and all episodes, with a dedicated player section that updates when an episode is selected.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${lexend.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
