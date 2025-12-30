import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Meta Checkout Webhook Handler',
  description: 'Receive and inspect Meta checkout webhook requests',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}

