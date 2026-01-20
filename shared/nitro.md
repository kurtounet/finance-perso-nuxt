Parfait. **Nitro seul = API back**. On garde le trio **DTO Zod + mapper + drizzle-zod (optionnel dev)**, avec Drizzle pour la DB.

## Arbo minimale

```
.
├─ nitro.config.ts
├─ .env.example
├─ server/
│  ├─ database/
│  │  ├─ db.ts
│  │  └─ schemas/goal.schema.ts
│  ├─ api/goals/
│  │  ├─ index.get.ts
│  │  └─ index.post.ts
│  ├─ api/goals/[id].patch.ts
│  └─ middleware/auth.ts
└─ shared/
   ├─ dto/goal.dto.ts
   ├─ mappers/goal.mapper.ts
   └─ types/db.ts
```

## package.json (extrait)

```json
{
  "type": "module",
  "scripts": {
    "dev": "nitro dev",
    "build": "nitro build",
    "start": "nitro start"
  },
  "dependencies": {
    "drizzle-orm": "^0.33.0",
    "mysql2": "^3.11.0",
    "zod": "^3.23.8",
    "drizzle-zod": "^0.5.1",
    "h3": "^1.12.0",
    "nitropack": "^2.9.7"
  }
}
```

## nitro.config.ts

```ts
export default defineNitroConfig({
  srcDir: ".",
  preset: "node-server",
  runtimeConfig: {
    dbHost: process.env.DB_HOST,
    dbUser: process.env.DB_USER,
    dbPassword: process.env.DB_PASSWORD,
    dbName: process.env.DB_NAME,
    jwtSecret: process.env.JWT_SECRET
  }
})
```

## .env.example

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=app
JWT_SECRET=changeme
```

## DB + Drizzle

```ts
// server/database/db.ts
import mysql from "mysql2/promise"
import { drizzle } from "drizzle-orm/mysql2"
import { useRuntimeConfig } from "nitropack/runtime"

let _db: ReturnType<typeof drizzle> | null = null

export function db() {
  if (_db) return _db
  const cfg = useRuntimeConfig()
  const pool = mysql.createPool({
    host: cfg.dbHost, user: cfg.dbUser, password: cfg.dbPassword,
    database: cfg.dbName, waitForConnections: true, connectionLimit: 10
  })
  _db = drizzle(pool)
  return _db
}
```

```ts
// server/database/schemas/goal.schema.ts
import { mysqlTable, bigint, varchar, decimal, date, timestamp } from "drizzle-orm/mysql-core"
import type { InferSelectModel, InferInsertModel } from "drizzle-orm"

export const goal = mysqlTable("goal", {
  id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
  userId: bigint("user_id", { mode: "number" }).notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  targetAmount: decimal("target_amount", { precision: 12, scale: 2 }).notNull(),
  currentAmount: decimal("current_amount", { precision: 12, scale: 2 }).notNull().default("0.00"),
  dueDate: date("due_date"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow(),
  updatedAt: timestamp("updated_at", { mode: "date" }).onUpdateNow(),
})

export type Goal = InferSelectModel<typeof goal>
export type GoalInsert = InferInsertModel<typeof goal>
```

## DTO + mapper

```ts
// shared/dto/goal.dto.ts
import { z } from "zod"

export const goalCreateSchema = z.object({
  name: z.string().min(1).max(255).trim(),
  targetAmount: z.coerce.number().positive(),
  currentAmount: z.coerce.number().min(0).default(0),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
}).strict()
export type GoalCreateDto = z.infer<typeof goalCreateSchema>

export const goalPatchSchema = goalCreateSchema.partial().strict()
export type GoalPatchDto = z.infer<typeof goalPatchSchema>
```

```ts
// shared/types/db.ts
export type { InferSelectModel, InferInsertModel } from "drizzle-orm"
```

```ts
// shared/mappers/goal.mapper.ts
import type { GoalInsert } from "~/server/database/schemas/goal.schema"
import type { GoalCreateDto, GoalPatchDto } from "../dto/goal.dto"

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

## Middleware auth (exemple tres simple)

```ts
// server/middleware/auth.ts
import { defineEventHandler, getHeader, createError } from "h3"

export default defineEventHandler(async (event) => {
  const auth = getHeader(event, "authorization")
  if (!auth) throw createError({ statusCode: 401, statusMessage: "Unauthorized" })
  // TODO: verifier le JWT et placer l user dans event.context.user
  event.context.user = { id: 123 }
})
```

## Endpoints

```ts
// server/api/goals/index.get.ts
import { defineEventHandler } from "h3"
import { db } from "~/server/database/db"
import { goal } from "~/server/database/schemas/goal.schema"

export default defineEventHandler(async () => {
  const rows = await db().select().from(goal)
  return { success: true, data: rows }
})
```

```ts
// server/api/goals/index.post.ts
import { defineEventHandler, readBody } from "h3"
import { db } from "~/server/database/db"
import { goal } from "~/server/database/schemas/goal.schema"
import { goalCreateSchema } from "~/shared/dto/goal.dto"
import { toGoalInsert } from "~/shared/mappers/goal.mapper"
import { createInsertSchema } from "drizzle-zod"

export default defineEventHandler(async (event) => {
  const userId = event.context.user?.id as number
  const dto = goalCreateSchema.parse(await readBody(event))
  const values = toGoalInsert(dto, userId)

  if (import.meta.dev) createInsertSchema(goal).parse(values) // filet dev

  const res = await db().insert(goal).values(values)
  return { success: true, id: (res as any)?.[0]?.insertId }
})
```

```ts
// server/api/goals/[id].patch.ts
import { defineEventHandler, readBody, getRouterParam, createError } from "h3"
import { db } from "~/server/database/db"
import { goal } from "~/server/database/schemas/goal.schema"
import { eq } from "drizzle-orm"
import { goalPatchSchema } from "~/shared/dto/goal.dto"
import { applyGoalPatch } from "~/shared/mappers/goal.mapper"
import { createInsertSchema } from "drizzle-zod"

export default defineEventHandler(async (event) => {
  const id = Number(getRouterParam(event, "id"))
  const patch = goalPatchSchema.parse(await readBody(event))

  const [current] = await db().select().from(goal).where(eq(goal.id, id)).limit(1)
  if (!current) throw createError({ statusCode: 404, statusMessage: "Not found" })

  const merged = applyGoalPatch(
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

  if (import.meta.dev) createInsertSchema(goal).parse(merged)

  await db().update(goal).set(merged).where(eq(goal.id, id))
  return { success: true }
})
```

## Notes rapides

* Decimal Drizzle renvoie des string: on normalise dans le mapper (Number(...)) ou on garde le type string cote DB et on ne convertit qu en sortie.
* Garder `schema.strict()` et `.partial()` pour PATCH.
* Ne pas exposer les schemas DB vers un client (ici Nitro seul, donc OK).
* Si besoin, factoriser en `base-repository` / `base-service`; pas d impact perf notable si c est simple et sans sur-abstraction.

**TL;DR**: Nitro seul = API propre avec **DTO Zod**, **mapper explicite**, **Drizzle** et **drizzle-zod en dev**. Minimal, robuste, evolutif.
