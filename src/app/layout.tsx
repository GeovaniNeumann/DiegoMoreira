import type { Metadata } from 'next'
import { Montserrat, Oswald } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
})

const oswald = Oswald({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald',
})

export const metadata: Metadata = {
  title: 'Diego Moreira - Elegância e Sofisticação | Boticário, Perfumes, Cestas e Chocolates',
  description: 'Revendedor oficial Boticário, perfumes importados, cestas personalizadas e chocolates finos.',
  keywords: 'Boticário, perfumes importados, cestas personalizadas, chocolates finos, Diego Moreira',
  authors: [{ name: 'Geovani Neumann' }],
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${montserrat.variable} ${oswald.variable}`}>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${montserrat.variable} ${oswald.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}