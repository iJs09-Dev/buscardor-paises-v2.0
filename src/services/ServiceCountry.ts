import { countriesPageSchema } from "../schemas/countrySchema"
import type { countryType } from "../types"

const LIMIT = 100
// Vite ofrece el proxy en desarrollo y en la vista previa local.
const useProxy = import.meta.env.DEV || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)

async function getCountriesPage(offset: number) {
    const endpoint = useProxy ? "/api/countries" : "https://api.restcountries.com/countries/v5"
    const response = await fetch(
        `${endpoint}?limit=${LIMIT}&offset=${offset}`,
        useProxy ? undefined : { headers: { Authorization: `Bearer ${import.meta.env.VITE_KEY_COUNTRY}` } }
    )

    if (!response.ok) {
        if (response.status === 403) {
            const body = await response.json().catch(() => null)
            if (body?.errors?.[0]?.code === "general.origin_not_allowed") {
                throw new Error(`Autoriza el dominio ${location.hostname} en la configuración de tu clave de REST Countries (403).`)
            }
        }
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
