import { z } from 'zod'

export const loanSchema = z.object({
  id: z.number(),
  userId: z.number(),
  amount: z.number(),
  interestRate: z.number(),
  startDate: z.string(),
  endDate: z.string(),
  monthlyPayment: z.number(),
  remainingBalance: z.number(),
})

export const insertLoanSchema = loanSchema.omit({ id: true })
export const updateLoanSchema = insertLoanSchema.partial()
