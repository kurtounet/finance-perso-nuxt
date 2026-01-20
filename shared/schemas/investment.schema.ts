import { z } from 'zod'

export const investmentSchema = z.object({
  id: z.number(),
  userId: z.number(),
  name: z.string(),
  amountInvested: z.number(),
  currentValue: z.number(),
  investmentType: z.enum(['stocks', 'real_estate', 'bonds', 'mutual_funds']),
  date: z.string(),
})

export const insertInvestmentSchema = investmentSchema.omit({ id: true })
export const updateInvestmentSchema = insertInvestmentSchema.partial()
