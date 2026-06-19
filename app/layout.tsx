import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter, Geist_Mono } from 'next/font/google'
import { MotionProvider } from '@/components/motion/motion-provider'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
})
const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Vishal Rajput — Senior Full-Stack Engineer | FinTech, iGaming & AI Systems',
  description:
    'Vishal Rajput builds scalable systems for FinTech, iGaming and AI. Senior Full-Stack Engineer specializing in real-time platforms, payment gateways, and cloud-native infrastructure.',
  generator: 'v0.app',
  keywords: [
    'Vishal Rajput',
    'Senior Full-Stack Engineer',
    'FinTech',
    'iGaming',
    'AI Agents',
    'Node.js',
    'React',
    'Next.js',
    'AWS',
    'Kubernetes',
  ],
  openGraph: {
    title: 'Vishal Rajput — Senior Full-Stack Engineer',
    description:
      'Building scalable systems for FinTech, iGaming & AI. Real-time platforms, payment gateways, and cloud-native infrastructure.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e14',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-background font-sans antialiased">
        <MotionProvider>{children}</MotionProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
