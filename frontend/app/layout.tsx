import type { Metadata } from 'next'
import './globals.css'
import '@fontsource-variable/inter/index.css'
import { Toaster } from 'react-hot-toast'

export const metadata: Metadata = {
  title: 'Flying Cloud - Free Shipping Rate Comparison',
  description: 'Free shipping rate comparison tool. Compare rates from all carriers, plan ahead, and find the best option for sending goods worldwide. We\'re not a delivery company - we help you compare and plan.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              borderRadius: '12px',
              padding: '16px',
            },
          }}
        />
        {children}
      </body>
    </html>
  )
}
