"use client"

import { useMemo, useState } from "react"

import { motion } from "framer-motion"

import { komponenty } from "@/szablony/komponenty"

import CopyButton from "@/components/ui/CopyButton"
import SearchBar from "@/components/ui/SearchBar"
import ThemeSwitcher from "@/components/ui/ThemeSwitcher"

export default function GeneratorPage() {
  const [typKomponentu, ustawTypKomponentu] =
    useState("button")

  const [darkMode, ustawDarkMode] = useState(true)

  const [search, ustawSearch] = useState("")

  const komponent = komponenty[
    typKomponentu as keyof typeof komponenty
  ]

  const wszystkieKomponenty = Object.keys(komponenty)

  const filtrowaneKomponenty = useMemo(() => {
    return wszystkieKomponenty.filter((komponent) =>
      komponent
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [search])

  return (
    <main
      className={`min-h-screen p-10 transition-all duration-300 ${
        darkMode
          ? "bg-zinc-950 text-white"
          : "bg-zinc-100 text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-5xl font-bold">
            Generator komponentów
          </h1>

          <ThemeSwitcher
            darkMode={darkMode}
            ustawDarkMode={ustawDarkMode}
          />
        </div>

        <div className="mb-6">
          <SearchBar
            search={search}
            ustawSearch={ustawSearch}
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {filtrowaneKomponenty.map((komponentNazwa) => (
            <button
              key={komponentNazwa}
              onClick={() =>
                ustawTypKomponentu(komponentNazwa)
              }
              className={`p-4 rounded-2xl border transition ${
                typKomponentu === komponentNazwa
                  ? "bg-blue-500 border-blue-500 text-white"
                  : darkMode
                  ? "bg-zinc-900 border-zinc-800 text-white"
                  : "bg-white border-zinc-300 text-black"
              }`}
            >
              {komponentNazwa}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border rounded-3xl p-8 ${
              darkMode
                ? "bg-zinc-900 border-zinc-800"
                : "bg-white border-zinc-300"
            }`}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">
                Wygenerowany kod
              </h2>

              <CopyButton kod={komponent.kod} />
            </div>

            <pre
              className={`overflow-auto text-sm ${
                darkMode
                  ? "text-zinc-300"
                  : "text-zinc-700"
              }`}
            >
              {komponent.kod}
            </pre>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`border rounded-3xl p-8 ${
              darkMode
                ? "bg-zinc-900 border-zinc-800"
                : "bg-white border-zinc-300"
            }`}
          >
            <h2 className="text-3xl font-bold mb-6">
              Preview
            </h2>

            <div className="flex items-center justify-center min-h-[400px] overflow-auto">
              {komponent.preview}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  )
}