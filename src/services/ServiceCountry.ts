import { countriesSchema } from "../schemas/countrySchema"
import type { countryType } from "../types"

const APIKey = import.meta.env.VITE_KEY_COUNTRY

const LIMIT = 100

async function getCountriesPage( offset: number ){
    
    const response = await fetch(
        `https://api.restcountries.com/countries/v5?limit=${LIMIT}&offset=${offset}`,
        {headers: {Authorization: `Bearer ${APIKey}`}}
    )

    const { data } = await response.json()

    const result = countriesSchema.safeParse(data.objects)

    if(!response.ok){
        throw new Error("No se pudo obtener la información de los países")
    }

    if(!result.success){
        throw new Error("Los datos recibidos no tienen el formato esperado")
    }

    return {
        countries: result.data,
        more: data.meta.more
    }
}

export async function getCountries() {

    const allCountries: countryType[] = []

    let offset = 0
    let more = true

    while(more){
        const page = await getCountriesPage(offset)
        allCountries.push(...page.countries)
        more = page?.more
        offset += LIMIT
    }

    return allCountries
}
