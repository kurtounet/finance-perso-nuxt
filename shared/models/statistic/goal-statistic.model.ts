import type { Goal } from '~~/shared/types/db'

export type GoalStatistic = Omit<
  Goal,
  'id' | 'createdAt' | 'updatedAt' | 'userId' | 'dueDate' | 'icon' | 'color'
>
