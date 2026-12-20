import { useEffect, useState } from "react"
import CardCountry from "./components/CardCountry"
import type { countryType } from "./types"
import CardInfo from "./components/CardInfo"
import Header from "./components/Header"
import { useAppStore } from "./stores/useAppStore"
import RegionFilter from "./components/RegionFilter"
import { PaginationWithSummary } from "./components/PaginationWithSummary"
import Spinner from "./components/Spinner"
import ErrorMessage from "./components/ErrorMessage"

function App() {

  const fetchCountry = useAppStore( state => state.fetchCountry )
  const countries = useAppStore( state => state.countries )
  const loading = useAppStore( state => state.loading )
  const error = useAppStore( state => state.error )
  const theme = useAppStore( state => state.theme )
  const toggleTheme = useAppStore( state => state.toggleTheme )

  const [search, setSearch] = useState('')
  //Para filtrar la región
  const [region, setRegion] = useState('')
  //Para paginacion
  const [currentPage, setCurrentPage] = useState(1)

  //Donde seleccionamos el pais
  const [selectCountry, setSelectCountry] = useState<countryType | null>(null)
  
  //limite de pagina
  const limitPage = 15

  //Calculamos
  const startIndex = (currentPage - 1) * limitPage

  const endIndex = startIndex + limitPage

  const searchCountry = countries.filter( country => {
    
    const showCountry = country.names.common
      .toLowerCase()
      .includes(search.toLowerCase())

    const showRegion = region === "" || country.region === region
    
    return showCountry && showRegion

  } )  

  const currentCountries= searchCountry.slice(
    startIndex,
    endIndex
  )

  //Contamos el total de paginacion
  const totalPage = Math.ceil(
    searchCountry.length / limitPage
  )

  useEffect( () => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  useEffect( () => {
      fetchCountry()
  }, [fetchCountry] )


  return (
    <>
      <Header
        SearchCountry={setSearch}
        toggleTheme={toggleTheme}
      />

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <RegionFilter
          countries={countries}
          region={region}
          setRegion={setRegion}
        />
        

        <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.7fr_1fr]">
          <section className="grid grid-cols-1 items-start gap-4 auto-rows-max sm:grid-cols-2">
              {loading ? (
                  <Spinner/>
                ) : error ? (
                  <ErrorMessage 
                    message={error}
                    onRetry={fetchCountry}
                  />
                ) : (
                  currentCountries.map( country => (
                    <CardCountry
                      key={country.codes.alpha_2}
                      country={country}
                      onSelectCountry={setSelectCountry}
                    />
                  ) )
                )}
              
          </section>
          
          <div className="lg:sticky lg:top-5">
            <CardInfo
              country={selectCountry}
            />
          </div>

        </div>

        {/* Agregar los botones */}
        <div className="mt-5">
          <PaginationWithSummary
            currentPage={currentPage}
            totalPages={totalPage}
            setCurrentPage={setCurrentPage}
          />
        </div>
      </main>

    </>
  )
}

export default App
