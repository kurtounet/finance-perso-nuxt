import { z } from 'zod'

// 1) DTO (shared/dto/goal.dto.ts) - utilisable front/back
export const goalCreateSchema = z.object({
  name: z.string().min(1).max(255),
  targetAmount: z.coerce.number().positive(),
  currentAmount: z.coerce.number().min(0).default(0),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
})
export type GoalCreateDto = z.infer<typeof goalCreateSchema>
