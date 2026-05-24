interface SearchBarProps {
  search: string
  ustawSearch: (value: string) => void
}

export default function SearchBar({
  search,
  ustawSearch,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Szukaj komponentów..."
      value={search}
      onChange={(e) => ustawSearch(e.target.value)}
      className="
        w-full
        p-4
        rounded-2xl
        border
        border-zinc-700
        bg-zinc-900
        text-white
        placeholder:text-zinc-500
      "
    />
  )
}