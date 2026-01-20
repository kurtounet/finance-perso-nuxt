Parfait. **Nuxt sans Nitro = front pur** qui consomme une API externe (Nest/Symfony/etc.).
Le pattern reste le même côté **front** : **DTO Zod + validation UX + appel HTTP typé**.
Les parties **Drizzle / drizzle-zod** restent **uniquement côté serveur** (dans ton API externe).

Voici un kit minimal prêt à coller.

# 1) DTOs (front)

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

export const goalPatchSchema = goalCreateSchema.partial().strict()
export type GoalPatchDto = z.infer<typeof goalPatchSchema>
```

# 2) Client HTTP (\$fetch) avec baseURL + auth

```ts
// app/services/http.ts
export interface ApiResponse<T> { success: boolean; data?: T; message?: string }

export function useHttp() {
  const config = useRuntimeConfig()
  const token = useCookie('access_token') // ou autre
  const client = $fetch.create({
    baseURL: config.public.apiBase, // ex: https://api.mondomaine.com
    onRequest({ options }) {
      options.headers = {
        ...(options.headers || {}),
        ...(token.value ? { Authorization: `Bearer ${token.value}` } : {}),
        Accept: 'application/json',
      }
    },
  })
  return client
}
```

`nuxt.config.ts` :

```ts
export default defineNuxtConfig({
  runtimeConfig: {
    public: { apiBase: process.env.NUXT_PUBLIC_API_BASE },
  },
})
```

# 3) Service métier (consomme l’API externe)

```ts
// app/services/goals.service.ts
import type { ApiResponse } from './http'
import { goalCreateSchema, goalPatchSchema, type GoalCreateDto, type GoalPatchDto } from '~/shared/dto/goal.dto'

export function useGoalService() {
  const http = useHttp()

  async function createGoal(raw: unknown) {
    const parsed = goalCreateSchema.parse(raw) // validation UX
    return http<ApiResponse<{ id: number }>>('/goals', { method: 'POST', body: parsed })
  }

  async function patchGoal(id: number, raw: unknown) {
    const parsed = goalPatchSchema.parse(raw)
    return http<ApiResponse<unknown>>(`/goals/${id}`, { method: 'PATCH', body: parsed })
  }

  async function listGoals(params?: Record<string, string | number | boolean>) {
    return http<ApiResponse<any[]>>('/goals', { query: params })
  }

  return { createGoal, patchGoal, listGoals }
}
```

# 4) Store Pinia (optionnel)

```ts
// app/stores/goal.store.ts
import { defineStore } from 'pinia'
import { useGoalService } from '~/services/goals.service'

export const useGoalStore = defineStore('GoalStore', {
  state: () => ({ items: [] as any[] }),
  actions: {
    async fetchAll() {
      const { listGoals } = useGoalService()
      const res = await listGoals()
      if (res.success && res.data) this.items = res.data
    },
    async create(form: unknown) {
      const { createGoal } = useGoalService()
      const res = await createGoal(form)
      await this.fetchAll()
      return res
    },
    async patch(id: number, form: unknown) {
      const { patchGoal } = useGoalService()
      const res = await patchGoal(id, form)
      await this.fetchAll()
      return res
    },
  },
})
```

# 5) Formulaire côté UI

```vue
<!-- app/components/GoalForm.vue -->
<script setup lang="ts">
import { reactive, ref } from 'vue'
import { goalCreateSchema } from '~/shared/dto/goal.dto'
import { useGoalStore } from '~/stores/goal.store'

const store = useGoalStore()
const form = reactive({ name: '', targetAmount: '', currentAmount: '0', dueDate: '' })
const errors = ref<Record<string, string>>({})

async function submit() {
  const parsed = goalCreateSchema.safeParse(form)
  if (!parsed.success) {
    const flat = parsed.error.flatten()
    errors.value = Object.fromEntries(Object.entries(flat.fieldErrors).map(([k, v]) => [k, v?.[0] ?? 'Invalid']))
    return
  }
  errors.value = {}
  await store.create(parsed.data)
}
</script>

<template>
  <form @submit.prevent="submit" class="space-y-4">
    <!-- inputs... -->
    <button class="btn">Enregistrer</button>
  </form>
</template>
```

# 6) Où se place Drizzle / drizzle-zod ?

* **Pas dans Nuxt (front-only)**.
* **Dans l’API externe** (Nest/Symfony/etc.) :

  * DTO serveur (Zod/class-validator) pour le **contrat d’API**.
  * **Mapper DTO → Insert**.
  * **`drizzle-zod` en filet** juste avant l’insert (dev/test).
  * Types DB via `InferSelectModel/InferInsertModel` (serveur only).

# 7) Variantes

* **GraphQL** : même idée, tu valides le formulaire avec Zod puis tu envoies une mutation via Apollo/urql.
* **Monorepo** : mets `shared/dto/*` dans un paquet partagé (importé par Nuxt + API).
* **Auth** : privilégie cookie httpOnly côté API. Si token en mémoire/cookie non httpOnly, l’injecter via l’intercepteur `$fetch` ci-dessus.

---

**TL;DR** Nuxt sans Nitro = **DTO Zod côté front**, **services HTTP typés**, **Pinia (optionnel)**.
La **validation BDD (Drizzle/drizzle-zod)** vit **exclusivement dans l’API** externe.
