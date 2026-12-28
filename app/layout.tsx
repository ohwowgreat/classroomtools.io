import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Classroom tools and an LMS for your whole school | classroomtools.io',
  description:
    'Free classroom tools for looking at images, close reading, exams and course planning, and Cadence, a free LMS for the whole school.',
  openGraph: {
    title: 'classroomtools.io',
    description:
      'Free classroom tools for looking at images, close reading, exams and course planning, and Cadence, a free LMS for the whole school.',
    url: 'https://classroomtools.io',
    siteName: 'classroomtools.io',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#14171b' },
  ],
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
