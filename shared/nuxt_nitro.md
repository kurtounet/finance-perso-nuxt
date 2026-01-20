Yes. Ta strategie est nickel et tu peux **abandonner les interfaces TS** sans regret.

Voici le kit minimal, concis, pret a copier.

## A garder

* **DTO Zod (front/back)**: contrat public + coercions + messages d’erreur UX.
* **Types DB**: `InferSelectModel` / `InferInsertModel` uniquement (depuis tes tables Drizzle).
* **Mapper**: `DTO -> Insert` (ajouts serveur, normalisations).
* **Filet dev**: `drizzle-zod` juste avant l’insert en DEV.

## Arbo rapide

```
shared/
  dto/goal.dto.ts
  mappers/goal.mapper.ts
  types/db.ts            // re-export Infer* de Drizzle
server/
  database/schemas/goal.schema.ts
  api/goals/[post|patch|get].ts
```

## Code exemple

### 1) DTOs (create + patch)

```ts
// shared/dto/goal.dto.ts
import { z } from 'zod'

export const goalCreateSchema = z.object({
  name: z.string().min(1).max(255).trim(),
  targetAmount: z.coerce.number().positive(),
  currentAmount: z.coerce.number().min(0).default(0),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
}).strict()

export type GoalCreateDto = z.infer<typeof goalCreateSchema>

// Patch = partiel + aucune cle inconnue
export const goalPatchSchema = goalCreateSchema.partial().strict()
export type GoalPatchDto = z.infer<typeof goalPatchSchema>
```

### 2) Types DB (pas d’interface)

```ts
// shared/types/db.ts
import type { InferSelectModel, InferInsertModel } from 'drizzle-orm'
export type { InferSelectModel, InferInsertModel } // re-export propre
```

### 3) Table + types derives Drizzle

```ts
// server/database/schemas/goal.schema.ts
import { mysqlTable, bigint, varchar, decimal, date, timestamp } from 'drizzle-orm/mysql-core'
import type { InferSelectModel, InferInsertModel } from 'drizzle-orm'

export const goal = mysqlTable('goal', {
  id: bigint('id', { mode: 'number' }).primaryKey().autoincrement(),
  userId: bigint('user_id', { mode: 'number' }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  targetAmount: decimal('target_amount', { precision: 12, scale: 2 }).notNull(),
  currentAmount: decimal('current_amount', { precision: 12, scale: 2 }).notNull().default('0.00'),
  dueDate: date('due_date'),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).onUpdateNow(),
})

export type Goal = InferSelectModel<typeof goal>
export type GoalInsert = InferInsertModel<typeof goal>
```

> NB: si tu veux des `number` pour DECIMAL, garde ton type custom (ex: `decimalAsNumber`) et aligne le DTO (`z.coerce.number()`).

### 4) Mapper explicite

```ts
// shared/mappers/goal.mapper.ts
import type { GoalInsert } from '~~/server/database/schemas/goal.schema' // seulement cote serveur
import type { GoalCreateDto, GoalPatchDto } from '../dto/goal.dto'

export function toGoalInsert(dto: GoalCreateDto, userId: number): GoalInsert {
  return {
    name: dto.name,
    targetAmount: dto.targetAmount,
    currentAmount: dto.currentAmount ?? 0,
    userId,
    dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
  }
}

export function applyGoalPatch(current: GoalInsert, patch: GoalPatchDto): GoalInsert {
  return {
    ...current,
    ...(patch.name !== undefined ? { name: patch.name } : {}),
    ...(patch.targetAmount !== undefined ? { targetAmount: patch.targetAmount } : {}),
    ...(patch.currentAmount !== undefined ? { currentAmount: patch.currentAmount } : {}),
    ...(patch.dueDate !== undefined ? { dueDate: patch.dueDate ? new Date(patch.dueDate) : null } : {}),
  }
}
```

### 5) Endpoints POST / PATCH (Nuxt Nitro style)

```ts
// server/api/goals/index.post.ts
import { db } from '~/server/database/db'
import { goal } from '~/server/database/schemas/goal.schema'
import { goalCreateSchema } from '~/shared/dto/goal.dto'
import { toGoalInsert } from '~/shared/mappers/goal.mapper'
// import { createInsertSchema } from 'drizzle-zod' // optionnel (dev)

export default defineEventHandler(async (event) => {
  const userId = 123 // depuis auth
  const dto = goalCreateSchema.parse(await readBody(event))
  const values = toGoalInsert(dto, userId)

  // filet dev (evite le drift DTO/DB)
  // if (process.dev) createInsertSchema(goal).parse(values)

  const res = await db.insert(goal).values(values)
  return { success: true, id: res[0].insertId }
})
```

```ts
// server/api/goals/[id].patch.ts
import { db } from '~/server/database/db'
import { goal } from '~/server/database/schemas/goal.schema'
import { eq } from 'drizzle-orm'
import { goalPatchSchema } from '~/shared/dto/goal.dto'
import { applyGoalPatch } from '~/shared/mappers/goal.mapper'

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, 'id'))
  const patch = goalPatchSchema.parse(await readBody(event))

  const [current] = await db.select().from(goal).where(eq(goal.id, id)).limit(1)
  if (!current) return setResponseStatus(event, 404), { success: false, message: 'Not found' }

  const updated = applyGoalPatch(
    {
      name: current.name,
      targetAmount: Number(current.targetAmount),
      currentAmount: Number(current.currentAmount),
      userId: current.userId,
      dueDate: current.dueDate ?? null,
      createdAt: current.createdAt,
      updatedAt: current.updatedAt,
    },
    patch
  )

  // if (process.dev) createInsertSchema(goal).parse(updated)

  await db.update(goal).set(updated).where(eq(goal.id, id))
  return { success: true }
})
```

### 6) Front (validation UX avant submit)

```ts
import { goalCreateSchema } from '~/shared/dto/goal.dto'

async function submit(form: unknown) {
  const parsed = goalCreateSchema.safeParse(form)
  if (!parsed.success) {
    // afficher errors pour l’UX
    return
  }
  await $fetch('/api/goals', { method: 'POST', body: parsed.data })
}
```

## Pièges a eviter

* ❌ Importer `server/database/schemas` dans le client.
* ❌ Re-declarer des interfaces TS: utilise `z.infer<typeof schema>` et `Infer*Model`.
* ✅ `schema.strict()` pour verrouiller les cles inconnues.
* ✅ `.partial()` pour PATCH.
* ✅ Normaliser dates/decimals dans le mapper (source unique de verite).
* ✅ `superRefine` si contrainte multi-champs (ex: `currentAmount <= targetAmount`).

## Conclusion

Tu es sur la bonne voie: **DTO Zod independant + Mapper + Types Drizzle + filet drizzle-zod en dev**. Plus besoin d’**interface** TS. Tu y gagnes en clarte, robustesse et DX.
