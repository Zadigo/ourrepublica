<template>
  <section id="people" class="max-w-6xl px-5 mx-auto mt-(--navbar-height) py-10 space-y-2">
    <div class="p-10 rounded-lg bg-slate-100 dark:bg-slate-700 space-y-2">
      <motion-group :preset="VueUseMotions.SlideVisibleOnceLeft" :delay="400" class="space-y-5">
        <article v-for="(item, idx) in aggregatedData" :key="item.fullName" class="bg-slate-100 dark:bg-slate-900 rounded-lg p-5 flex items-center gap-5">
          <span class="text-5xl font-bold">
            {{ idx }} •
          </span>
          
          <div class="flex items-center gap-5">
            <u-avatar src="images/img1.jpg" />
            <div>
              <nuxt-link :to="`/people/${item.id}`" class="text-lg text-slate-500/80 hover:text-slate-500 transition">
                <h2 class="text-xl font-semibold">{{ item.fullName }}</h2>
              </nuxt-link>
  
              <p class="text-lg text-warning">{{ item.amount }}€</p>
            </div>
          </div>
        </article>
      </motion-group>
    </div>
  </section>
</template>

<script setup lang="ts">
import { VueUseMotions } from '~/types/motion';

const politicians = usePoliticianFixture()
const _politicians = computed(() => politicians.value.data.politicians)
const { aggregatedData } = useAggregatedFundsDataComposable(_politicians)
</script>
