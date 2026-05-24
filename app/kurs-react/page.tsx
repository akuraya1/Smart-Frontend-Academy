export default function ReactCoursePage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-6xl font-bold mb-10">
          Kurs React
        </h1>

        <div className="space-y-8">
          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              Co to jest React?
            </h2>

            <p className="text-zinc-400 leading-8">
              React jest biblioteką JavaScript
              służącą do budowy interfejsów
              użytkownika.
            </p>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              Komponent React
            </h2>

            <pre className="bg-black p-6 rounded-2xl overflow-auto text-green-400">
{`export default function App() {
  return (
    <h1>Hello React</h1>
  )
}`}
            </pre>
          </section>

          <section className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-4">
              useState
            </h2>

            <p className="text-zinc-400">
              Hook useState służy do zarządzania
              stanem komponentu.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}