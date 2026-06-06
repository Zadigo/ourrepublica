<template>
  <div>
    <div class="flex">
      <u-input v-model="search" />
      <u-select :items="['title', 'amount', 'date']" class="min-w-25" v-model="sortBy" />
    </div>

    <u-accordion :items="accordionItems">
      <template #default="{ item }">
        <h1 class="text-lg font-bold">
          {{ item.label }}
        </h1>
      </template>
    </u-accordion>
  </div>
</template>

<script setup lang="ts">
const { search, sortBy, accordionItems } = useFundsStore()
</script>
