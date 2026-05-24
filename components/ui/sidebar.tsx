interface SidebarProps {
  wybranaKategoria: string
  ustawKategorie: (value: string) => void
}

export default function Sidebar({
  wybranaKategoria,
  ustawKategorie,
}: SidebarProps) {
  const kategorie = [
    "Wszystkie",
    "Buttons",
    "Forms",
    "Navigation",
    "Sections",
    "Cards",
  ]

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 h-fit">
      <h2 className="text-2xl font-bold mb-6">
        Kategorie
      </h2>

      <div className="flex flex-col gap-3">
        {kategorie.map((kategoria) => (
          <button
            key={kategoria}
            onClick={() => ustawKategorie(kategoria)}
            className={`p-3 rounded-xl text-left transition ${
              wybranaKategoria === kategoria
                ? "bg-blue-500 text-white"
                : "bg-zinc-800 text-zinc-300"
            }`}
          >
            {kategoria}
          </button>
        ))}
      </div>
    </div>
  )
}