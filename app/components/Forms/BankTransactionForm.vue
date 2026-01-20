<script setup lang="ts">
import { ref } from 'vue'
import type { z } from 'zod'
import { insertBankTransactionSchema } from '~~/shared/schemas/bank-transaction.schema'

type BankTransaction = z.infer<typeof insertBankTransactionSchema>

const formData = ref<Partial<BankTransaction>>({})
const errors = ref<z.ZodError['formErrors']['fieldErrors'] | null>(null)

const handleSubmit = () => {
  const result = insertBankTransactionSchema.safeParse(formData.value)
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
      <label for="accountId">Account ID</label>
      <input id="accountId" v-model.number="formData.accountId" type="number" />
      <div v-if="errors?.accountId">{{ errors.accountId.join(', ') }}</div>
    </div>
    <div>
      <label for="accountingDate">Accounting Date</label>
      <input id="accountingDate" v-model="formData.accountingDate" type="text" />
      <div v-if="errors?.accountingDate">{{ errors.accountingDate.join(', ') }}</div>
    </div>
    <div>
      <label for="simplifiedLabel">Simplified Label</label>
      <input id="simplifiedLabel" v-model="formData.simplifiedLabel" type="text" />
      <div v-if="errors?.simplifiedLabel">{{ errors.simplifiedLabel.join(', ') }}</div>
    </div>
    <div>
      <label for="operationLabel">Operation Label</label>
      <input id="operationLabel" v-model="formData.operationLabel" type="text" />
      <div v-if="errors?.operationLabel">{{ errors.operationLabel.join(', ') }}</div>
    </div>
    <div>
      <label for="reference">Reference</label>
      <input id="reference" v-model="formData.reference" type="text" />
      <div v-if="errors?.reference">{{ errors.reference.join(', ') }}</div>
    </div>
    <div>
      <label for="additionalInfo">Additional Info</label>
      <input id="additionalInfo" v-model="formData.additionalInfo" type="text" />
      <div v-if="errors?.additionalInfo">{{ errors.additionalInfo.join(', ') }}</div>
    </div>
    <div>
      <label for="operationType">Operation Type</label>
      <input id="operationType" v-model="formData.operationType" type="text" />
      <div v-if="errors?.operationType">{{ errors.operationType.join(', ') }}</div>
    </div>
    <div>
      <label for="category">Category</label>
      <input id="category" v-model="formData.category" type="text" />
      <div v-if="errors?.category">{{ errors.category.join(', ') }}</div>
    </div>
    <div>
      <label for="subCategory">Sub Category</label>
      <input id="subCategory" v-model="formData.subCategory" type="text" />
      <div v-if="errors?.subCategory">{{ errors.subCategory.join(', ') }}</div>
    </div>
    <div>
      <label for="debit">Debit</label>
      <input id="debit" v-model.number="formData.debit" type="number" step="0.01" />
      <div v-if="errors?.debit">{{ errors.debit.join(', ') }}</div>
    </div>
    <div>
      <label for="credit">Credit</label>
      <input id="credit" v-model.number="formData.credit" type="number" step="0.01" />
      <div v-if="errors?.credit">{{ errors.credit.join(', ') }}</div>
    </div>
    <div>
      <label for="operationDate">Operation Date</label>
      <input id="operationDate" v-model="formData.operationDate" type="text" />
      <div v-if="errors?.operationDate">{{ errors.operationDate.join(', ') }}</div>
    </div>
    <div>
      <label for="valueDate">Value Date</label>
      <input id="valueDate" v-model="formData.valueDate" type="text" />
      <div v-if="errors?.valueDate">{{ errors.valueDate.join(', ') }}</div>
    </div>
    <div>
      <label for="operationPointing">Operation Pointing</label>
      <input id="operationPointing" v-model="formData.operationPointing" type="checkbox" />
      <div v-if="errors?.operationPointing">{{ errors.operationPointing.join(', ') }}</div>
    </div>
    <button type="submit">Submit</button>
  </form>
</template>
