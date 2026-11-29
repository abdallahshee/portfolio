
import './globals.css'
import '@mantine/core/styles.css'
import '@mantine/notifications/styles.css'
import '@mantine/tiptap/styles.css'

import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Inter, Space_Grotesk } from 'next/font/google'

import {
  MantineProvider,
  ColorSchemeScript,
} from '@mantine/core'

import { Notifications } from '@mantine/notifications'

import Header from '@/components/header'
import Footer from '@/components/footer'
import ScrollToTop from '@/components/scroll-top'
import { ScrollToTopOnRouteChange } from '@/components/scroll-top-on-route-chnage'
import WhatsAppButton from '@/components/whatsapp-button'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Abdallah Shee | Full-Stack Developer',
    template: '%s | Abdallah Shee',
  },
  description:
    'Portfolio of Abdallah Shee, a full-stack developer building practical software solutions for business operations, workflow automation, and digital experiences.',
  applicationName: 'Abdallah Shee Portfolio',
  icons: {
    icon: '/favicon.ico',
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'Abdallah Shee | Full-Stack Developer',
    description:
      'Explore software solutions, projects, and development work by Abdallah Shee.',
    type: 'website',
  },
}



export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ColorSchemeScript defaultColorScheme="dark" />
      </head>

      <body
        className={`${inter.variable} ${spaceGrotesk.variable} min-h-screen overflow-x-clip font-sans antialiased selection:bg-teal-400/25`}
      >
        <MantineProvider defaultColorScheme="dark">
          <Notifications position="top-right" />

          <div className="flex min-h-screen flex-col">
            <a
              href="#main-content"
              className="sr-only z-[100] rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
              Skip to content
            </a>

            <Header />

            <main
              id="main-content"
              className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-24 lg:px-8"
            >
              <ScrollToTopOnRouteChange />

              {children}

              <ScrollToTop />
            </main>

            <Footer />
          </div>
          <WhatsAppButton />
        </MantineProvider>
      </body>
    </html>
  )
}
