import { create } from 'zustand'
import { createCountry, type createCountryType } from './CountryStore'
import { devtools } from 'zustand/middleware'

export const useAppStore = create<createCountryType>()(devtools( (...a) => ({
    ...createCountry(...a)
}) ))
