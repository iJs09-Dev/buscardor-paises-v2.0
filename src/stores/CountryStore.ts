import type { StateCreator } from "zustand"
import { getCountries } from "../services/ServiceCountry"
import type { countriesType } from "../types"

export type createCountryType = {
    countries: countriesType
    loading: boolean
    error: string | null
    //Guarda el estado
    theme: "ligth" | "dark"
    fetchCountry: () => Promise<void>
    //Manda a llamar el estado
    toggleTheme: () => void
}

export const createCountry : StateCreator<createCountryType> = (set) => ({
    countries: [],
    loading: false,
    error: null,
    theme: "ligth",
    fetchCountry: async () => {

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
        set( state => ({
            theme: state.theme === "ligth" ? "dark" : "ligth"
        }) )
    }
})

