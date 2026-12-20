import {z} from 'zod'

export const countrySchema = z.object({
    area: z.object({
        kilometers: z.number(),
        miles:z.number()
    }), 
    borders: z.array(
        z.string()
    ),
    capitals: z.array(
        z.object({
            name: z.string()
        })
    ),
    coordinates: z.object({
        lat: z.number(),
        lng: z.number()
    }),
    codes: z.object({
        alpha_2: z.string()
    }),
    continents: z.array(
        z.string()
    ),
    currencies: z.array(
        z.object({
            code: z.string(),
            name: z.string(),
            symbol: z.string()
        })
    ),
    descriptions: z.object({
        long: z.string(),
        short: z.string()
    }),
    flag: z.object({
        emoji: z.string(),
        url_png: z.string(),
        url_svg: z.string()
    }),
    languages: z.array((
        z.object({
            name: z.string()
        })
    )),
    names: z.object({
        common: z.string()
    }),
    parent: z.object({
        alpha_2: z.string(),
        alpha_3: z.string()
    }),
    population: z.number(),
    region: z.string(),
    timezones: z.array(
        z.string()
    )
})

export const countriesSchema = z.array(countrySchema)

export const countriesPageSchema = z.object({
    data: z.object({
        objects: countriesSchema,
        meta: z.object({ more: z.boolean() })
    })
})
