import type { countryType } from "../types"

type RegionFilterProps = {
  countries: countryType[]
  region: string
  setRegion: (value: string) => void
}

export default function RegionFilter({countries, region, setRegion} : RegionFilterProps) {

  const regions = [
    { value: "", label: "Todos" },
    { value: "Africa", label: "África" },
    { value: "Americas", label: "América" },
    { value: "Asia", label: "Asia" },
    { value: "Europe", label: "Europa" },
    { value: "Oceania", label: "Oceanía" },
    { value: "Antarctic", label: "Antártida" }
  ]

  //filtramos por región
  const regionCountry = ( region : string ) => {
    return countries.filter( 
      country => country.region === region
     ).length
  }

  return (

    <div role="group" aria-label="Filtrar por región" className="grid grid-cols-3 gap-1.5 rounded-2xl border border-border bg-card p-2 shadow-sm min-[800px]:grid-cols-7">
      {regions.map( item => {
        const count = item.value === ""
          ? countries.length
          : regionCountry(item.value)

        const isActive = region === item.value

        return(
          <button 
            key={item.value}
            onClick={() => setRegion(item.value)}
            type="button"
            aria-pressed={isActive}
            className="flex cursor-pointer items-center justify-center gap-1 rounded-xl py-2 text-sm font-medium text-muted-foreground transition-colors first:col-span-full hover:bg-muted hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground max-[360px]:text-xs sm:gap-2 min-[800px]:first:col-span-1"
          >{item.label}
            <span className={`rounded-md px-1 py-0.5 text-xs tabular-nums sm:px-1.5 ${isActive ? "bg-primary-foreground/10" : "bg-muted"}`}>
              {count}
            </span>
          </button>
        )
      })}
        
    </div>
  )
}
