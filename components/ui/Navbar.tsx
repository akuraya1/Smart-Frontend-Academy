import Link from "next/link"

export default function Navbar() {
  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 px-10 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-white text-2xl font-bold">
          Smart Frontend Academy
        </h1>

        <div className="flex gap-6 text-zinc-300 text-sm">
          <Link href="/">Home</Link>

          <Link href="/generator">
            Generator
          </Link>

          <Link href="/kurs-html">
            HTML
          </Link>

          <Link href="/kurs-css">
            CSS
          </Link>

          <Link href="/kurs-react">
            React
          </Link>

          <Link href="/analiza">
            Analiza
          </Link>
        </div>
      </div>
    </nav>
  )
}