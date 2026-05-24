import Link from "next/link"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-10">
      <div className="max-w-7xl mx-auto">
        <section className="mb-20">
          <h1 className="text-7xl font-bold mb-6">
            Smart Frontend Academy
          </h1>

          <p className="text-zinc-400 text-2xl max-w-3xl leading-10">
            Platforma edukacyjna do nauki
            frontend developmentu oraz
            generowania nowoczesnych komponentów UI.
          </p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <Link
            href="/kurs-html"
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <h2 className="text-3xl font-bold mb-4">
              HTML
            </h2>

            <p className="text-zinc-400">
              Nauka podstaw HTML.
            </p>
          </Link>

          <Link
            href="/kurs-css"
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <h2 className="text-3xl font-bold mb-4">
              CSS
            </h2>

            <p className="text-zinc-400">
              Stylizacja interfejsów.
            </p>
          </Link>

          <Link
            href="/kurs-react"
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <h2 className="text-3xl font-bold mb-4">
              React
            </h2>

            <p className="text-zinc-400">
              Nowoczesny frontend development.
            </p>
          </Link>

          <Link
            href="/generator"
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <h2 className="text-3xl font-bold mb-4">
              Generator
            </h2>

            <p className="text-zinc-400">
              Generowanie komponentów UI.
            </p>
          </Link>


          <Link
            href="/analiza"
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >
            <h2 className="text-3xl font-bold mb-4">
              Analiza
            </h2>

            <p className="text-zinc-400">
              Analiza.
            </p>
          </Link>
        </section>
      </div>
    </main>
  )
}