<template>
  <u-card id="funds" class="space-y-4">
    <template #header >
      <div class="flex justify-between items-center">
        <u-input v-model="search" :placeholder="`Search ${accordionItems.length} cases...`" class="w-80" />
        <u-select :items="['title', 'amount', 'date']" icon="lucide-arrow-up-a-z" class="min-w-25" v-model="sortBy" />
      </div>
    </template>

    <u-accordion :items="accordionItems">
      <template #default="{ item }">
        <h1 class="text-lg font-bold">
          {{ item.label }}
        </h1>
      </template>
    </u-accordion>
  </u-card>
</template>

<script setup lang="ts">
const { search, sortBy, accordionItems } = useFundsStore()
</script>
