import { Syne, DM_Sans } from 'next/font/google'
import './globals.css'

const syne = Syne({ subsets: ['latin'], variable: '--font-display', weight: ['600','700','800'] })
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-body', weight: ['400','500','600','700'] })

export const metadata = {
  title: 'WealthSpring — Smart Wealth Management',
  description: 'Grow your money smarter, not harder. SEBI registered. RBI compliant.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${dmSans.variable} font-body bg-white text-primary antialiased`}>
        {children}
      </body>
    </html>
  )
}
