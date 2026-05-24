export default function AnalizaPage() {
  return (
    <main className="min-h-screen text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-bold mb-10">
          Analiza kodu
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Wynik analizy
            </h2>

            <ul className="space-y-4 text-zinc-300">
              <li> Poprawna struktura komponentu</li>
              <li> Tailwind CSS detected</li>
              <li> Responsive layout</li>
              <li> Accessibility score: 92%</li>
            </ul>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <h2 className="text-2xl font-bold mb-6">
              Sugestie optymalizacji
            </h2>

            <ul className="space-y-4 text-zinc-300">
              <li> Użyj memoization</li>
              <li> Dodaj lazy loading</li>
              <li> Zmniejsz nesting komponentów</li>
              <li> Użyj reusable components</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}