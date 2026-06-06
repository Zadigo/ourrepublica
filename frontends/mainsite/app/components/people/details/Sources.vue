<template>
  <u-card class="space-y-4">
    <template #header>
      <h2 class="text-xl font-semibold flex items-center gap-2">
        <u-badge :label="sourceDetails.length" color="primary" />
        Sources
      </h2>
    </template>
    
    <div class="space-y-2">
      <!-- Sources -->
      <div v-for="(sourceDetail, idx) in sourceDetails" :key="sourceDetail.id" class="group bg-slate-50 dark:bg-slate-800 dark:text-slate-50 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700 p-3 cursor-pointer flex justify-around items-center gap-2 transition-all ease-in-out duration-200">
        <div class="flex items-center gap-3">
          <nuxt-img src="brands/media/parisien.svg" class="max-w-30" />

          <div class="flex flex-col">
            <span class="font-semibold">{{ sourceDetail.title }}</span>
            <span class="text-sm"><nuxt-time :datetime="sourceDetail.publicationDate" date-style="long" relative /></span>
          </div>
        </div>

        <icon name="i-lucide-external-link" class="group-hover:scale-105 group-hover:-rotate-12 transition-transform duration-200" />
      </div>
    </div>
  </u-card>
</template>

<script setup lang="ts">
const { funds } = useFundsStore()
const sourceDetails = computed(() => funds.value.map(fund => fund.sources).flat() || [])
</script>
