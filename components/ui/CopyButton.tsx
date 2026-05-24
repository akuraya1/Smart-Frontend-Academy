"use client"

interface CopyButtonProps {
  kod: string
}

export default function CopyButton({
  kod,
}: CopyButtonProps) {
  const kopiujKod = async () => {
    await navigator.clipboard.writeText(kod)

    alert("Kod skopiowany!")
  }

  return (
    <button
      onClick={kopiujKod}
      className="bg-green-500 hover:bg-green-600 transition px-5 py-3 rounded-xl"
    >
      Copy code
    </button>
  )
}