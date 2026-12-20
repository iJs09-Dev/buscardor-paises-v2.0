import { Globe2, Moon, Search, Sun } from "lucide-react"
import TextType from "./TextType"
import countryVideo from "../assets/videos/country-background-optimized.webm"
import { useAppStore } from "../stores/useAppStore"

type HeaderProps = {
  onSearch: (value: string) => void
}

const titles = [
  "Explora el mundo",
  "Descubre su población",
  "Encuentra el país que desees",
]

export default function Header({ onSearch }: HeaderProps) {
  const theme = useAppStore(state => state.theme)
  const toggleTheme = useAppStore(state => state.toggleTheme)
  const themeLabel = theme === "dark" ? "Activar modo claro" : "Activar modo oscuro"

  return (
    <header className="relative isolate overflow-hidden bg-slate-900 text-white">
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 -z-20 h-full w-full object-cover dark:saturate-75"
      >
        <source src={countryVideo} type="video/webm" />
      </video>
      <div className="absolute inset-0 -z-10 bg-[image:var(--hero-overlay)]" />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-8">
        <a href="/" className="flex items-center gap-2.5 rounded-md text-lg font-semibold tracking-tight sm:text-xl">
          <Globe2 aria-hidden="true" className="size-6 dark:text-primary" />
          Buscador de países
        </a>

        <button
          type="button"
          aria-label={themeLabel}
          title={themeLabel}
          onClick={toggleTheme}
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/40 bg-black/25 shadow-sm backdrop-blur-md transition-colors hover:bg-black/45 dark:border-primary/40 dark:bg-card/80 dark:text-primary dark:hover:bg-muted"
        >
          {theme === "dark" ? <Sun className="size-5" /> : <Moon className="size-5" />}
        </button>
      </nav>

      <div id="explore" className="mx-auto flex flex-col items-center px-5 pb-16 text-center sm:pb-24 lg:pb-28">
        <h1 className="flex min-h-32 items-end justify-center text-balance text-4xl font-semibold tracking-tight drop-shadow-sm sm:text-5xl md:text-6xl lg:min-h-40 lg:text-7xl">
          <TextType
            as="span"
            text={titles}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor
            cursorCharacter="_"
            cursorClassName="dark:text-primary"
            deletingSpeed={50}
            cursorBlinkDuration={0.5}
          />
        </h1>

        <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/95 sm:text-lg">
          Descubre países, culturas y lugares increíbles.
          Explora información de todo el mundo desde un solo lugar.
        </p>

        <label className="mt-8 flex w-full max-w-xl items-center gap-3 rounded-2xl border border-white/70 bg-card/95 px-5 text-foreground shadow-xl shadow-black/15 backdrop-blur-md transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/50 dark:border-white/25 dark:focus-within:border-ring">
          <Search aria-hidden="true" className="size-5 shrink-0 text-muted-foreground dark:text-primary" />
          <input
            type="search"
            aria-label="Buscar un país"
            placeholder="Busca un país..."
            className="min-w-0 flex-1 bg-transparent py-4 text-base outline-none placeholder:text-muted-foreground sm:text-lg"
            onChange={event => onSearch(event.target.value)}
          />
        </label>
      </div>
    </header>
  )
}
