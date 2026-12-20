import type { StateCreator } from "zustand"
import { getCountries } from "../services/ServiceCountry"
import type { countriesType } from "../types"

export type createCountryType = {
    countries: countriesType
    loading: boolean
    error: string | null
    //Guarda el estado
    theme: "light" | "dark"
    fetchCountry: () => Promise<void>
    //Manda a llamar el estado
    toggleTheme: () => void
}

export const createCountry : StateCreator<createCountryType> = (set, get) => ({
    countries: [],
    loading: false,
    error: null,
    theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
    fetchCountry: async () => {
        if (get().loading) return

        set({ 
            loading: true,
            error: null
         })

        try {
            const countries = await getCountries()
            set({
                countries
            })    
        } catch (error) {
            set({
                error: 
                    error instanceof Error
                        ? error.message
                        : "Ocurrió un error al cargar los países"
            })
            
        } finally{
            set({loading: false})
        }
    },
    toggleTheme: () => {
        const theme = get().theme === "light" ? "dark" : "light"
        document.documentElement.classList.toggle("dark", theme === "dark")
        set({ theme })
        try {
            localStorage.setItem("countries-theme", theme)
        } catch {
            // El cambio sigue activo durante esta visita.
        }
    }
})

