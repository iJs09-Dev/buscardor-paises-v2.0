import { countriesPageSchema } from "../schemas/countrySchema"
import type { countryType } from "../types"

const LIMIT = 100
// Vite ofrece el proxy en desarrollo y en la vista previa local.
const useProxy = import.meta.env.DEV || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)

async function getCountriesPage(offset: number) {
    const endpoint = useProxy ? "/api/countries" : import.meta.env.VITE_COUNTRIES_URL
    if (!endpoint) throw new Error("Falta configurar la URL del servicio de países.")
    const response = await fetch(`${endpoint}?limit=${LIMIT}&offset=${offset}`)
    if (!response.ok) {
        throw new Error(`No se pudo obtener la información de los países (HTTP ${response.status}).`)
    }

    const result = countriesPageSchema.safeParse(await response.json().catch(() => null))
    if (!result.success) {
        throw new Error("Los datos recibidos no tienen el formato esperado")
    }

    return result.data.data
}

export async function getCountries() {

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
