import {z} from 'zod'
import type { countriesSchema, countrySchema } from "../schemas/countrySchema";

export type countryType = z.infer< typeof countrySchema >
export type countriesType = z.infer< typeof countriesSchema >
