import './globals.css'

export const metadata = {
  title: 'Personal Dashboard',
  description: 'Dashboard fitness moderno',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}