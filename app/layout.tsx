import "./globals.css"
import Navbar from "@/components/ui/Navbar"

export const metadata = {
  title: "Smart Frontend Generator",
  description: "Projekt dyplomowy",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl">
      <body className="bg-zinc-950">
        <Navbar />
        {children}
      </body>
    </html>
  )
}