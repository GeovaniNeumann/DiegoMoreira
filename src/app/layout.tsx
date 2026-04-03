import type { Metadata } from 'next'
import { Montserrat, Oswald } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat'
})

const oswald = Oswald({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-oswald'
})

export const metadata: Metadata = {
  title: 'Diego Moreira - Elegância e Sofisticação | Boticário, Perfumes, Cestas e Chocolates',
  description: 'Revendedor oficial Boticário, perfumes importados, cestas personalizadas e chocolates finos. Elegância e sofisticação em cada detalhe.',
  keywords: 'Boticário, perfumes importados, cestas personalizadas, chocolates finos, Diego Moreira, revendedor',
  authors: [{ name: 'Geovani Neumann' }],
  viewport: 'width=device-width, initial-scale=1',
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
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className={`${montserrat.variable} ${oswald.variable}`}>
        {children}
      </body>
    </html>
  )
}