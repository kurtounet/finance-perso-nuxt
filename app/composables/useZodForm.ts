// composables/useZodForm.ts
import { reactive, ref, computed } from 'vue'
import type { z } from 'zod'

type FieldType = 'text' | 'email' | 'number' | 'checkbox' | 'select' | 'textarea' | 'group'
export type FieldMeta = {
  /** dot path, e.g. "address.city" */
  path: string
  /** label suggestion */
  label: string
  type: FieldType
  /** only for select */
  options?: { label: string; value: string }[]
  /** zod constraints */
  constraints?: Record<string, any>
}

function toLabel(key: string) {
  return key
    .split('.')
    .slice(-1)[0]
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase())
}

function buildDefaultValue(shape: z.ZodTypeAny): any {
  // Preserve Zod defaults if any
  const defAny = (shape as any)._def
  if (defAny?.defaultValue) return defAny.defaultValue()

  if (shape instanceof z.ZodString) return ''
  if (shape instanceof z.ZodNumber) return undefined
  if (shape instanceof z.ZodBoolean) return false
  if (shape instanceof z.ZodEnum) return undefined
  if (shape instanceof z.ZodNullable) return null
  if (shape instanceof z.ZodOptional) return undefined
  if (shape instanceof z.ZodObject) {
    const out: Record<string, any> = {}
    const shapeDef = shape.shape
    for (const key in shapeDef) {
      out[key] = buildDefaultValue(shapeDef[key])
    }
    return out
  }
  return undefined
}

function flattenShape(shape: z.ZodTypeAny, prefix = ''): FieldMeta[] {
  // groups (objects) are returned as nested fields + a group item for visual grouping
  if (shape instanceof z.ZodObject) {
    const list: FieldMeta[] = []
    const shapeDef = shape.shape
    for (const key in shapeDef) {
      const child = shapeDef[key]
      const path = prefix ? `${prefix}.${key}` : key

      // push a group marker for nested objects (except root)
      if (child instanceof z.ZodObject) {
        list.push({ path, label: toLabel(path), type: 'group' })
        list.push(...flattenShape(child, path))
        continue
      }

      // unwrap optional/nullable for UI typing
      let base: z.ZodTypeAny = child
      while (base instanceof z.ZodOptional || base instanceof z.ZodNullable) {
        base = (base as any)._def.innerType
      }

      let type: FieldType = 'text'
      const constraints: Record<string, any> = {}

      if (base instanceof z.ZodString) {
        const checks = (base as any)._def.checks as any[]
        const hasEmail = checks?.some(c => c.kind === 'email')
        type = hasEmail ? 'email' : 'text'
        for (const c of checks || []) {
          if (c.kind === 'min') constraints.minLength = c.value
          if (c.kind === 'max') constraints.maxLength = c.value
        }
      } else if (base instanceof z.ZodNumber) {
        type = 'number'
        const checks = (base as any)._def.checks as any[]
        for (const c of checks || []) {
          if (c.kind === 'min') constraints.min = c.value
          if (c.kind === 'max') constraints.max = c.value
          if (c.kind === 'int') constraints.step = 1
        }
      } else if (base instanceof z.ZodBoolean) {
        type = 'checkbox'
      } else if (base instanceof z.ZodEnum) {
        type = 'select'
        const values = (base as any)._def.values as string[]
        const options = values.map(v => ({ label: toLabel(v), value: v }))
        return list.concat({
          path,
          label: toLabel(path),
          type,
          options,
          constraints,
        })
      } else {
        // fallback (e.g. union/literal) -> text/textarea (simple)
        type = 'text'
      }

      list.push({ path, label: toLabel(path), type, constraints })
    }
    return list
  }
  return []
}

function setDeep(obj: any, path: string, value: any) {
  const keys = path.split('.')
  let cur = obj
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i]
    cur[k] ??= {}
    cur = cur[k]
  }
  cur[keys[keys.length - 1]] = value
}

function getDeep(obj: any, path: string) {
  return path.split('.').reduce((acc, k) => (acc == null ? acc : acc[k]), obj)
}

export function useZodForm<TSchema extends z.ZodTypeAny>(schema: TSchema) {
  // build model defaults from schema
  const initial = buildDefaultValue(schema)
  const model = reactive<any>({ ...initial })
  const fields = computed<FieldMeta[]>(() => flattenShape(schema))
  const errors = ref<Record<string, string>>({})

  function validateField(path: string) {
    // validate entire object to get consistent issues, but focus on this path
    const parse = schema.safeParse(model)
    if (parse.success) {
      delete errors.value[path]
      return true
    }
    // find first issue for this path
    const issue = parse.error.issues.find(i => i.path.join('.') === path)
    if (!issue) delete errors.value[path]
    else errors.value[path] = issue.message
    return !issue
  }

  function validateAll() {
    const res = schema.safeParse(model)
    errors.value = {}
    if (!res.success) {
      for (const i of res.error.issues) {
        errors.value[i.path.join('.')] = i.message
      }
      return { ok: false as const, data: null }
    }
    return { ok: true as const, data: res.data }
  }

  function bindConstraints(meta: FieldMeta) {
    const c = meta.constraints ?? {}
    const attrs: Record<string, any> = {}
    if (meta.type === 'text' || meta.type === 'email' || meta.type === 'textarea') {
      if (c.minLength != null) attrs.minlength = c.minLength
      if (c.maxLength != null) attrs.maxlength = c.maxLength
    }
    if (meta.type === 'number') {
      if (c.min != null) attrs.min = c.min
      if (c.max != null) attrs.max = c.max
      if (c.step != null) attrs.step = c.step
    }
    return attrs
  }

  function setValue(path: string, value: any) {
    setDeep(model, path, value)
    validateField(path)
  }

  async function handleSubmit(onValid: (data: any) => Promise<void> | void) {
    const res = validateAll()
    if (!res.ok) return
    await onValid(res.data)
  }

  return {
    model,
    fields,
    errors,
    getValue: (path: string) => getDeep(model, path),
    setValue,
    bindConstraints,
    validateField,
    handleSubmit,
  }
}
