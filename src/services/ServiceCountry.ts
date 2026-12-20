import { countriesPageSchema, countriesSchema } from "../schemas/countrySchema"
import type { countryType } from "../types"

const LIMIT = 100
// Vite ofrece el proxy en desarrollo y en la vista previa local.
const useProxy = import.meta.env.DEV || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)

async function getCountriesPage(offset: number) {
    const response = await fetch(`/api/countries?limit=${LIMIT}&offset=${offset}`)
    if (!response.ok) {
        throw new Error(`Error al consultar los países (HTTP ${response.status}).`)
    }

    const result = countriesPageSchema.safeParse(await response.json().catch(() => null))
    if (!result.success) {
        throw new Error("Los datos recibidos no tienen el formato esperado")
    }

    return result.data.data
}

export async function getCountries() {

    // Pages sirve el catálogo abierto de REST Countries sin credenciales.
    if (!useProxy) {
        const response = await fetch(`${import.meta.env.BASE_URL}countries.json`)
        if (!response.ok) throw new Error(`Error al cargar el catálogo (HTTP ${response.status}).`)
        const catalog = await response.json()
        return countriesSchema.parse(catalog.countries)
    }

    const allCountries: countryType[] = []

    let offset = 0
    let more = true

    while (more) {
        const page = await getCountriesPage(offset)
        allCountries.push(...page.objects)
        more = page.meta.more
        offset += LIMIT
    }

    return allCountries
}
