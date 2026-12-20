import { ArrowRight, ChevronDown, Globe2 } from "lucide-react"
import type { countryType } from "../types"

type CardCountryProps = {
  country: countryType
  selected: boolean
  inline: boolean
  onSelectCountry: (country: countryType) => void
}

export default function CardCountry({country, selected, inline, onSelectCountry}: CardCountryProps) {
  const flagUrl = country.flag.url_svg || country.flag.url_png
  const action = inline && selected ? "Ocultar detalles" : "Ver país"

  return (
    <article
      data-selected={selected}
      className="group flex min-w-0 scroll-mt-(--filter-height) scroll-mb-[min(17rem,30dvh)] flex-col rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-sm transition-colors hover:border-interactive/60 focus-within:border-interactive data-[selected=true]:border-interactive data-[selected=true]:ring-1 data-[selected=true]:ring-interactive/30"
    >
      <div className="flex items-center gap-3">
        {flagUrl ? (
          <img
            className="h-9 w-12 shrink-0 rounded-md object-cover ring-1 ring-border"
            src={flagUrl}
            alt={`Bandera de ${country.names.common}`}
          />
        ) : (
          <span className="grid h-9 w-12 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground ring-1 ring-border">
            <Globe2 aria-label="Bandera no disponible" className="size-5" />
          </span>
        )}
        <h2 className="min-w-0 flex-1 text-base leading-tight font-semibold tracking-tight wrap-anywhere sm:text-lg">
          {country.names.common}
        </h2>
        <span className="shrink-0 rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
          {country.region}
        </span>
      </div>

      <dl className="my-4 grid flex-1 grid-cols-2 gap-4">
        <div>
          <dt className="text-xs text-muted-foreground">Población</dt>
          <dd className="mt-1 text-sm font-semibold">{(country.population / 1_000_000).toFixed(1)}M</dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Capital</dt>
          <dd className="mt-1 text-sm font-semibold wrap-anywhere">{country.capitals[0]?.name ?? "Sin capital"}</dd>
        </div>
      </dl>

      <div className="border-t border-border pt-3">
        <button
          type="button"
          aria-expanded={inline ? selected : undefined}
          aria-pressed={inline ? undefined : selected}
          aria-label={`${action}: ${country.names.common}`}
          aria-controls={!inline || selected ? "country-info" : undefined}
          onClick={() => onSelectCountry(country)}
          className="flex w-full cursor-pointer items-center justify-between rounded-sm text-sm font-medium text-interactive hover:underline"
        >
          {action}
          {inline ? (
            <ChevronDown aria-hidden="true" className="size-4 transition-transform group-data-[selected=true]:rotate-180" />
          ) : (
            <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
          )}
        </button>
      </div>
    </article>
  )
}
