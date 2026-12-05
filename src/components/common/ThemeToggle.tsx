import { Sun, Moon } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useThemeStore()
  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2 rounded-xl hover:bg-[var(--surface-muted)] transition-all duration-150"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark
        ? <Sun className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
        : <Moon className="w-4.5 h-4.5 text-[var(--text-secondary)]" />
      }
    </button>
  )
}
