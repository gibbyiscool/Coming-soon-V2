import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-6 right-6 z-50 w-4 h-4 rounded-full transition-all duration-300 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-white/50"
      style={{
        backgroundColor: theme === "dark" ? "#4AFFD7" : "#7A4AFF",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)"
      }}
      aria-label="Toggle theme"
    />
  )
}
