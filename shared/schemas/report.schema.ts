import { z } from 'zod'

export const reportSchema = z.object({
  id: z.number(),
  userId: z.number(),
  reportType: z.enum(['monthly', 'annual']),
  startDate: z.string(),
  endDate: z.string(),
  generatedAt: z.string().optional(),
  data: z.any(),
})

export const insertReportSchema = reportSchema.omit({ id: true, generatedAt: true })
export const updateReportSchema = insertReportSchema.partial()
