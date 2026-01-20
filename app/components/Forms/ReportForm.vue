<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertReportSchema } from '~~/shared/schemas/report.schema'

type Report = z.infer<typeof insertReportSchema>

const formData = ref<Partial<Report>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertReportSchema.safeParse(formData.value)
  if (!result.success) {
    errors.value = result.error.formErrors.fieldErrors
  } else {
    errors.value = null
    // Handle successful submission
    console.log('Form submitted successfully:', result.data)
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <label for="userId">User ID</label>
      <input id="userId" v-model.number="formData.userId" type="number" />
      <div v-if="errors?.userId">{{ errors.userId.join(', ') }}</div>
    </div>
    <div>
      <label for="reportType">Report Type</label>
      <select id="reportType" v-model="formData.reportType">
        <option value="monthly">Monthly</option>
        <option value="annual">Annual</option>
      </select>
      <div v-if="errors?.reportType">{{ errors.reportType.join(', ') }}</div>
    </div>
    <div>
      <label for="startDate">Start Date</label>
      <input id="startDate" v-model="formData.startDate" type="text" />
      <div v-if="errors?.startDate">{{ errors.startDate.join(', ') }}</div>
    </div>
    <div>
      <label for="endDate">End Date</label>
      <input id="endDate" v-model="formData.endDate" type="text" />
      <div v-if="errors?.endDate">{{ errors.endDate.join(', ') }}</div>
    </div>
    <div>
      <label for="data">Data</label>
      <textarea id="data" v-model="formData.data"></textarea>
      <div v-if="errors?.data">{{ errors.data.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
