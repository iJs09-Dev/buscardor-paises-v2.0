import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react"
import CardCountry from "./components/CardCountry"
import type { countryType } from "./types"
import CardInfo from "./components/CardInfo"
import Header from "./components/Header"
import { useAppStore } from "./stores/useAppStore"
import RegionFilter from "./components/RegionFilter"
import { PaginationWithSummary } from "./components/PaginationWithSummary"
import Spinner from "./components/Spinner"
import ErrorMessage from "./components/ErrorMessage"

const pageSize = 15

// Coinciden con las columnas sm y el panel lateral lg de Tailwind.
const tablet = window.matchMedia("(min-width: 40rem)")
const desktop = window.matchMedia("(min-width: 64rem)")

function subscribeLayout(update: () => void) {
  tablet.addEventListener("change", update)
  desktop.addEventListener("change", update)
  return () => {
    tablet.removeEventListener("change", update)
    desktop.removeEventListener("change", update)
  }
}

function getLayout() {
  return desktop.matches ? "desktop" : tablet.matches ? "tablet" : "mobile"
}

function App() {
  const fetchCountry = useAppStore(state => state.fetchCountry)
  const countries = useAppStore(state => state.countries)
  const loading = useAppStore(state => state.loading)
  const error = useAppStore(state => state.error)

  const [search, setSearch] = useState("")
  const [region, setRegion] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedCode, setSelectedCode] = useState<string | null>(null)
  const filtersRef = useRef<HTMLDivElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)
  const detailsRef = useRef<HTMLDivElement>(null)
  const layout = useSyncExternalStore(subscribeLayout, getLayout)
  const inline = layout !== "desktop"

  const filteredCountries = countries.filter(country =>
    country.names.common.toLowerCase().includes(search.toLowerCase()) &&
    (!region || country.region === region)
  )
  const startIndex = (currentPage - 1) * pageSize
  const currentCountries = filteredCountries.slice(startIndex, startIndex + pageSize)
  const totalPages = Math.ceil(filteredCountries.length / pageSize)
  const selectedIndex = currentCountries.findIndex(country => country.codes.alpha_2 === selectedCode)
  const selectedCountry = currentCountries[selectedIndex]
  const rowEnd = layout === "tablet" && selectedIndex % 2 === 0
    ? Math.min(selectedIndex + 1, currentCountries.length - 1)
    : selectedIndex

  useEffect(() => {
    fetchCountry()
  }, [fetchCountry])

  useEffect(() => {
    const filters = filtersRef.current
    const results = resultsRef.current
    if (!filters || !results) return

    // El filtro ocupa varias filas en pantallas pequeñas.
    const observer = new ResizeObserver(() => {
      results.style.setProperty("--filter-height", `${filters.offsetHeight}px`)
    })
    observer.observe(filters, { box: "border-box" })
    return () => observer.disconnect()
  }, [])

  function changeRegion(value: string) {
    if (value === region) return
    setRegion(value)
    setCurrentPage(1)
    if (filtersRef.current?.getBoundingClientRect().top === 0) {
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ block: "start" }))
    }
  }

  function selectCountry(country: countryType) {
    if (inline && country === selectedCountry) {
      setSelectedCode(null)
      return
    }
    setSelectedCode(country.codes.alpha_2)
    if (!inline) {
      detailsRef.current?.scrollTo({ top: 0 })
      return
    }

    // Mantén la tarjeta visible y deja espacio para el inicio de la ficha.
    requestAnimationFrame(() => {
      const card = resultsRef.current?.querySelector('article[data-selected="true"]')
      card?.scrollIntoView({ block: "nearest" })
    })
  }

  return (
    <>
      <Header onSearch={value => {
        setSearch(value)
        setCurrentPage(1)
      }} />

      <main className="mx-auto w-full max-w-7xl px-4 pt-1 pb-6 sm:px-6 lg:px-8">
        <div ref={filtersRef} className="sticky top-0 z-10 -mx-2 bg-background px-2 py-3 lg:py-5">
          <RegionFilter
            countries={countries}
            region={region}
            setRegion={changeRegion}
          />
        </div>

        <div ref={resultsRef} className="grid scroll-mt-(--filter-height) items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 [&_button]:scroll-mt-(--filter-height)">
            {loading ? (
              <Spinner />
            ) : error ? (
              <ErrorMessage message={error} onRetry={fetchCountry} />
            ) : !currentCountries.length ? (
              <p role="status" className="col-span-full rounded-2xl border border-border bg-card px-6 py-16 text-center text-muted-foreground">
                No hay países que coincidan con tu búsqueda.
              </p>
            ) : (
              currentCountries.map((country, index) => (
                <Fragment key={country.codes.alpha_2}>
                  <CardCountry
                    country={country}
                    selected={country === selectedCountry}
                    inline={inline}
                    onSelectCountry={selectCountry}
                  />
                  {inline && selectedCountry && index === rowEnd && (
                    <div className="col-span-full min-w-0">
                      <CardInfo key={selectedCode} country={selectedCountry} />
                    </div>
                  )}
                </Fragment>
              ))
            )}
          </section>

          {!inline && (
            <div
              ref={detailsRef}
              className="sticky top-(--filter-height) max-h-[calc(100dvh-var(--filter-height)-1rem)] min-w-0 overflow-y-auto rounded-2xl"
            >
              <CardInfo country={selectedCountry ?? null} />
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <PaginationWithSummary
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>
    </>
  )
}

export default App
