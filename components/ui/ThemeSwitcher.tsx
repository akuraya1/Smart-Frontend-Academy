"use client"

import { Moon, Sun } from "lucide-react"

interface ThemeSwitcherProps {
  darkMode: boolean
  ustawDarkMode: (value: boolean) => void
}

export default function ThemeSwitcher({
  darkMode,
  ustawDarkMode,
}: ThemeSwitcherProps) {
  return (
    <button
      onClick={() => ustawDarkMode(!darkMode)}
      className="
        p-3
        rounded-2xl
        border
        border-zinc-700
        bg-zinc-900
        text-white
        transition
      "
    >
      {darkMode ? <Sun size={22} /> : <Moon size={22} />}
    </button>
  )
}