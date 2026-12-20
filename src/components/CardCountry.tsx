import type { countryType } from "../types"

type CardCountryProps = {
  country: countryType
  onSelectCountry: (country : countryType) => void
}

export default function CardCountry({country, onSelectCountry} : CardCountryProps) {

  const flagUrl = country.flag.url_svg || country.flag.url_png

  return (
    <article className="group rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md">
      <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <img 
              className="h-9 w-12 shrink-0 rounded-md object-cover ring-1 ring-zinc-200" 
              src={flagUrl}
              alt={`Bandera de ${country.names.common}`} 
            />
            <h2 className="truncate text-base font-semibold tracking-tight text-zinc-900 sm:text-lg">{country.names.common}</h2>
          </div>
          
          <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-500">{country.region}</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="">
          <p className="text-xs text-zinc-400">Población</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900">{(country.population / 1_000_000).toFixed(1)}M</p>
        </div>

        <div className="">
          <p className="text-xs text-zinc-400">Capital</p>
          <p className="mt-1 text-sm font-semibold text-zinc-900">{country.capitals[0]?.name ?? "Sin capital"}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">

        <button 
            onClick={() => onSelectCountry(country)}
            className="flex cursor-pointer items-center gap-1.5 text-sm font-medium text-zinc-700 transition group-hover:text-zinc-950"
          >
            Ver Pais
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4 transition-transform group-hover:translate-x-0.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
          </svg>
        </button>
      </div>
    </article>
  )
}
