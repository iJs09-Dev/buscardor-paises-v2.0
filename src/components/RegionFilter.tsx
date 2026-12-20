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

    <div className="flex gap-2 overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-50 p-1.5 scrollbar-none">
      {regions.map( item => {
        const count = item.value === ""
          ? countries.length
          : regionCountry(item.value)

        const isActive = region === item.value

        return(
          <button 
            key={item.value}
            onClick={() => setRegion(item.value)}
            className={`
                border py-1 px-3 rounded-xl transition cursor-pointer
                ${isActive ? "bg-zinc-900 text-white shadow-sm" : "text-zinc-500 hover:bg-white hover:text-zinc-900"}
              `}
          >{item.label}
            <span className="ml-1.5 text-xs opacity-60">
              {count}
            </span>
          </button>
        )
      })}
        
    </div>
  )
}
