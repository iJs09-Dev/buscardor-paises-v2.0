import { useState } from "react"
import { Compass, Globe2 } from "lucide-react"
import type { countryType } from "../types"

type CardInfoProps = {
  country: countryType | null
}

const tabs = {
  overview: "General",
  geography: "Geografía",
  economy: "Economía",
} as const

type Tab = keyof typeof tabs

type Detail = {
  label: string
  value: string
  extra?: string
}

export default function CardInfo({ country }: CardInfoProps) {
  const [activeTab, setActiveTab] = useState<Tab>("overview")

  if (!country) {
    return (
      <aside id="country-info" className="flex min-h-52 flex-col items-center justify-center gap-5 rounded-2xl border border-border bg-card p-6 text-center shadow-sm">
        <div className="grid size-14 place-items-center rounded-full border border-interactive/20 bg-interactive/10 text-interactive ring-8 ring-interactive/5">
          <Compass className="size-7" strokeWidth={1.5} aria-hidden="true" />
        </div>
        <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
          Selecciona un país para ver su información.
        </p>
      </aside>
    )
  }

  const flagUrl = country.flag.url_svg || country.flag.url_png
  const currency = country.currencies[0]
  const population = { label: "Población", value: country.population.toLocaleString() }
  const area = { label: "Área", value: `${country.area.kilometers.toLocaleString()} km²` }
  const timezone = { label: "Zona horaria", value: country.timezones[0] ?? "Sin información" }
  const money = { label: "Moneda", value: currency?.name ?? "Sin información" }

  const details: Record<Tab, Detail[]> = {
    overview: [
      population,
      area,
      { label: "Capital", value: country.capitals[0]?.name ?? "Sin capital" },
      { ...money, extra: currency && `${currency.symbol} · ${currency.code}` },
    ],
    geography: [
      area,
      { label: "Coordenadas", value: `${country.coordinates.lat}, ${country.coordinates.lng}` },
      { label: "Fronteras", value: country.borders.join(", ") || "Sin fronteras terrestres" },
      timezone,
    ],
    economy: [
      money,
      { label: "Código", value: currency?.code ?? "—" },
      { label: "Símbolo", value: currency?.symbol ?? "—" },
      population,
    ],
  }

  const additionalInfo = [
    { label: "Idioma principal", value: country.languages[0]?.name ?? "Sin información" },
    timezone,
    { label: "Código internacional", value: country.codes.alpha_2 },
  ]

  return (
    <aside id="country-info" className="overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm">
      <div className="relative flex min-h-52 items-end bg-slate-800 p-5">
        {flagUrl ? (
          <img
            className="absolute inset-0 h-full w-full object-cover"
            src={flagUrl}
            alt={`Bandera de ${country.names.common}`}
          />
        ) : (
          <Globe2 aria-label="Bandera no disponible" className="absolute -top-8 -right-8 size-64 text-slate-600" strokeWidth={1} />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/95 via-slate-950/45 to-transparent" />
        <div className="relative text-white">
          <h2 className="text-3xl font-semibold tracking-tight wrap-anywhere drop-shadow-md">{country.names.common}</h2>
          <p className="mt-1 text-sm">{country.region}</p>
        </div>
      </div>

      <div className="flex gap-1 border-b border-border p-2">
        {(Object.keys(tabs) as Tab[]).map(tab => (
          <button
            key={tab}
            type="button"
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 cursor-pointer rounded-lg px-1 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground aria-pressed:bg-interactive/10 aria-pressed:text-interactive"
          >
            {tabs[tab]}
          </button>
        ))}
      </div>

      <dl className="grid grid-cols-2 gap-3 p-4">
        {details[activeTab].map(({label, value, extra}) => (
          <div key={label} className="rounded-xl border border-border bg-muted/70 p-3 sm:p-4">
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className="mt-2 text-base leading-snug font-semibold tracking-tight wrap-anywhere">
              {value}
              {extra && <span className="mt-1 block text-xs font-normal text-muted-foreground">{extra}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <dl className="space-y-3 border-t border-border p-4 text-sm">
        {additionalInfo.map(({label, value}) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
