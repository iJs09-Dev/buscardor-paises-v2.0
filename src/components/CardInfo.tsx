import { useState } from "react"
import type { countryType } from "../types"

type CardInfoProps = {
  country: countryType | null
}

type Tab = "overview" | "geography" | "economy"

export default function CardInfo({ country }: CardInfoProps) {

  const [activeTab, setActiveTab] = useState<Tab>("overview")

  if (!country) {
    return (
      <aside className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <div className="flex min-h-40 items-center justify-center text-center">
          <p className="max-w-xs text-sm leading-relaxed text-zinc-500">
            Selecciona un país para ver su información.
          </p>
        </div>
      </aside>
    )
  }

  const renderContent = () => {

    if (activeTab === "overview") {
      return (
        <div className="grid grid-cols-2 gap-3 px-4 pb-4">

          {/* POBLACIÓN */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Población
            </p>

            <p className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
              {country.population.toLocaleString()}
            </p>
          </div>


          {/* ÁREA */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Área
            </p>

            <p className="mt-2 text-lg font-semibold tracking-tight text-zinc-900">
              {country.area.kilometers.toLocaleString()} km²
            </p>
          </div>


          {/* CAPITAL */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Capital
            </p>

            <p className="mt-2 truncate text-sm font-semibold text-zinc-900">
              {country.capitals[0]?.name ?? "Sin capital"}
            </p>
          </div>


          {/* MONEDA */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">

            <p className="text-xs font-medium text-zinc-400">
              Moneda
            </p>

            <div className="mt-2 flex flex-col gap-1">

              <span className="truncate text-sm font-semibold text-zinc-900">
                {country.currencies[0]?.name ?? "Sin información"}
              </span>

              <span className="text-xs text-zinc-500">
                {country.currencies[0]?.symbol ?? "—"} ·{" "}
                {country.currencies[0]?.code ?? "—"}
              </span>

            </div>

          </div>

        </div>
      )
    }


    if (activeTab === "geography") {
      return (
        <div className="grid grid-cols-2 gap-3 px-4 pb-4">

          {/* ÁREA */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Área
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.area.kilometers.toLocaleString()} km²
            </p>
          </div>


          {/* COORDENADAS */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Coordenadas
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.coordinates.lat},{" "}
              {country.coordinates.lng}
            </p>
          </div>


          {/* FRONTERAS */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">

            <p className="text-xs font-medium text-zinc-400">
              Fronteras
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.borders.length > 0
                ? country.borders.join(", ")
                : "Sin fronteras terrestres"}
            </p>

          </div>


          {/* ZONA HORARIA */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">

            <p className="text-xs font-medium text-zinc-400">
              Zona horaria
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.timezones[0] ?? "Sin información"}
            </p>

          </div>

        </div>
      )
    }


    if (activeTab === "economy") {
      return (
        <div className="grid grid-cols-2 gap-3 px-4 pb-4">

          {/* MONEDA */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Moneda
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.currencies[0]?.name ?? "Sin información"}
            </p>
          </div>


          {/* CÓDIGO */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Código
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.currencies[0]?.code ?? "—"}
            </p>
          </div>


          {/* SÍMBOLO */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Símbolo
            </p>

            <p className="mt-2 text-lg font-semibold text-zinc-900">
              {country.currencies[0]?.symbol ?? "—"}
            </p>
          </div>


          {/* POBLACIÓN */}
          <div className="rounded-xl border border-zinc-100 bg-zinc-50/80 p-4">
            <p className="text-xs font-medium text-zinc-400">
              Población
            </p>

            <p className="mt-2 text-sm font-semibold text-zinc-900">
              {country.population.toLocaleString()}
            </p>
          </div>

        </div>
      )
    }

    return null
  }


  const flagUrl =
    country.flag.url_svg || country.flag.url_png


  return (
    <aside className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">

      {/* HEADER */}
      <div className="relative h-56">

        <img
          className="h-full w-full object-cover"
          src={flagUrl}
          alt={`Bandera de ${country.names.common}`}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

        {/* INFORMACIÓN */}
        <div className="absolute bottom-5 left-5 right-5 text-white">

          <p className="text-3xl font-semibold tracking-tight">
            {country.names.common}
          </p>

          <p className="mt-1 text-sm text-white/80">
            {country.region}
          </p>

        </div>

      </div>


      {/* TABS */}
      <div className="flex gap-1 border-b border-zinc-100 p-2">

        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`flex-1 cursor-pointer rounded-lg px-2 py-2 text-xs font-medium transition ${
            activeTab === "overview"
              ? "bg-zinc-100 text-zinc-900"
              : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
          }`}
        >
          General
        </button>


        <button
          type="button"
          onClick={() => setActiveTab("geography")}
          className={`flex-1 cursor-pointer rounded-lg px-2 py-2 text-xs font-medium transition ${
            activeTab === "geography"
              ? "bg-zinc-100 text-zinc-900"
              : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
          }`}
        >
          Geografía
        </button>


        <button
          type="button"
          onClick={() => setActiveTab("economy")}
          className={`flex-1 cursor-pointer rounded-lg px-2 py-2 text-xs font-medium transition ${
            activeTab === "economy"
              ? "bg-zinc-100 text-zinc-900"
              : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-700"
          }`}
        >
          Economía
        </button>

      </div>


      {/* CONTENIDO */}
      <div className="pt-4">
        {renderContent()}
      </div>


      {/* INFORMACIÓN ADICIONAL */}
      <div className="border-t border-zinc-100 px-4 py-4">

        <div className="flex items-center justify-between gap-4 py-2">
          <span className="text-xs text-zinc-400">
            Idioma principal
          </span>

          <span className="truncate text-right text-xs font-medium text-zinc-700">
            {country.languages[0]?.name ?? "Sin información"}
          </span>
        </div>


        <div className="flex items-center justify-between gap-4 py-2">
          <span className="text-xs text-zinc-400">
            Zona horaria
          </span>

          <span className="truncate text-right text-xs font-medium text-zinc-700">
            {country.timezones[0] ?? "Sin información"}
          </span>
        </div>


        <div className="flex items-center justify-between gap-4 py-2">
          <span className="text-xs text-zinc-400">
            Código internacional
          </span>

          <span className="text-xs font-medium text-zinc-700">
            {country.codes.alpha_2}
          </span>
        </div>

      </div>

    </aside>
  )
}