import TextType from "./TextType";
import countryVideo from '../assets/videos/country-background-optimized.webm'
import { useAppStore } from "../stores/useAppStore";

type HeaderProps = {
  SearchCountry: (value: string) => void;
  toggleTheme: () => void
};

export default function Header({ SearchCountry }: HeaderProps) {

  const theme = useAppStore( state => state.theme )
  const toggleTheme = useAppStore( state => state.toggleTheme )

  return (
    <header className="relative h-150 w-full overflow-hidden">

      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source
          src={countryVideo}
          type="video/webm"
        />
      </video>

      <div className="absolute inset-0 bg-black/25" />

      <div className="absolute inset-0 bg-linear-to-b from-black/20 via-black/10 to-white/5" />

      <div className="relative z-10 h-full">

        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">

          <a
            href="/"
            className="text-xl font-semibold tracking-tight text-zinc-200"
          >
            Buscador de países
          </a>

          <div className="border border-amber-300 rounded-3xl p-0 m-0">
            <button
            type="button"
            aria-label="Cambiar tema"
            onClick={toggleTheme}
            className={`cursor-pointer rounded-full p-1.5 transition
              ${
                theme === "dark"
                  ? "text-amber-50 hover:bg-white/10"
                  : "text-zinc-900 hover:bg-white/30"
              }`}
          >
            {theme === "dark" ? (
                 <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-7"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2.25a.75.75 0 0 1 .75.75v.75a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM4.5 12a.75.75 0 0 1-.75.75H3a.75.75 0 0 1 0-1.5h.75A.75.75 0 0 1 4.5 12Zm15 0a.75.75 0 0 1 .75-.75H21a.75.75 0 0 1 0 1.5h-.75A.75.75 0 0 1 19.5 12ZM12 19.5a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-.75a.75.75 0 0 1 .75-.75ZM5.636 5.636a.75.75 0 0 1 1.06 0l.53.53a.75.75 0 1 1-1.06 1.06l-.53-.53a.75.75 0 0 1 0-1.06Zm11.668 0a.75.75 0 0 1 1.06 1.06l-.53.53a.75.75 0 1 1-1.06-1.06l.53-.53ZM5.636 18.364a.75.75 0 0 1 0-1.06l.53-.53a.75.75 0 1 1 1.06 1.06l-.53.53a.75.75 0 0 1-1.06 0Zm11.668 0-.53-.53a.75.75 0 1 1 1.06-1.06l.53.53a.75.75 0 0 1-1.06 1.06ZM12 7.25a4.75 4.75 0 1 0 0 9.5 4.75 4.75 0 0 0 0-9.5Z"
                    clipRule="evenodd"
                  />
                </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-7"
              >
                <path
                  fillRule="evenodd"
                  d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69.75.75 0 0 1 .981.98 10.503 10.503 0 0 1-9.694 6.46c-5.799 0-10.5-4.7-10.5-10.5 0-4.368 2.667-8.112 6.46-9.694a.75.75 0 0 1 .818.162Z"
                  clipRule="evenodd"
                />
              </svg>
            )}
          </button>
          </div>
          

        </nav>

        {/* =========================
            HERO
        ========================== */}
        <main
          id="explore"
          className="flex h-110 flex-col items-center justify-center px-6 text-center"
        >

          {/* TÍTULO */}
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl lg:text-7xl">

            <TextType
              text={[
                "Explora el mundo",
                "Descubre su población",
                "Encuentra el país que desees",
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor
              cursorCharacter="_"
              deletingSpeed={50}
              cursorBlinkDuration={0.5}
            />

          </h1>

          {/* DESCRIPCIÓN */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Descubre países, culturas y lugares increíbles.
            Explora información de todo el mundo desde un solo lugar.
          </p>

          {/* BUSCADOR */}
          <div className="mt-8 flex w-full max-w-xl items-center rounded-2xl border border-white/70 bg-white/90 p-1.5 shadow-xl shadow-black/15 backdrop-blur-md transition focus-within:border-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="size-5 text-zinc-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35m1.35-5.65a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                />
            </svg>

            <input
              type="text"
              placeholder="Busca un país..."
              className="flex-1 bg-transparent px-4 py-2.5 text-base text-zinc-900 outline-none placeholder:text-zinc-500 sm:text-lg"
              onChange={(e) => SearchCountry(e.target.value)}
            />

          </div>

        </main>

      </div>

    </header>
  );
}