export default function CssCoursePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-6xl font-bold mb-10">
          Kurs CSS
        </h1>

        <div className="space-y-8">
          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              Co to jest CSS?
            </h2>

            <p className="text-zinc-400 leading-8">
              CSS służy do stylizacji stron
              internetowych.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              Przykład stylizacji
            </h2>

            <pre className="bg-black p-6 rounded-2xl overflow-auto text-green-400">
{`body {
  background: black;
  color: white;
}

button {
  padding: 12px;
}`}
            </pre>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              Flexbox
            </h2>

            <p className="text-zinc-400">
              Flexbox umożliwia budowę
              nowoczesnych layoutów.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}