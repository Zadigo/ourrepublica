<template>
  <u-card id="general-info" class="space-y-4">
    <h1 class="text-3xl font-bold">
      {{ politician?.firstname }} {{ politician?.lastname }} <u-button :to="`/ranking?q=${politician?.id}`" variant="subtle"><icon name="lucide-list-ordered" /></u-button>
    </h1>

    <u-popover mode="hover">
      <h3 class="text-2xl font-semibold mt-2 mb-5 underline underline-offset-4 decoration-dotted">
        {{ totalAmount }}€
      </h3>

      <template #content>
        <div class="p-10">
          <p>
            Average amount per case: {{ averageAmount }}€
          </p>
        </div>
      </template>
    </u-popover>

    <div class="flex gap-2">
      <u-badge :label="politician?.state" color="info" />
      <u-badge :label="politician?.party" color="info" />
    </div>
  </u-card>
</template>

<script setup lang="ts">
import type { Politician } from '~/types'

 
const { politician } = defineProps<{
  politician: Politician
}>()

const { totalAmount, totalCases, averageAmount } = useCorruptionCasesStatisticsComposable(politician.misUsedFunds)
</script>
