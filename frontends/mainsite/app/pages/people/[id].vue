<template>
  <section id="politician" class="max-w-6xl mx-auto grid grid-cols-12 gap-5 mt-(--navbar-height) py-10">
    <div class="col-span-12">

    </div>

    <div class="col-span-6 space-y-4">
      <!-- Image -->
      <div class="rounded-md overflow-hidden">
        <motion :preset="VueUseMotions.Pop">
          <nuxt-img src="/images/img1.jpg" />
        </motion>
      </div>

      <!-- Sources -->
      <lazy-people-details-sources hydrate-on-visible />
    </div>
    
    <div class="col-span-6 space-y-2">
      <!-- Details -->
      <people-details-general-information :politician="politician" />

      <u-card id="description" class="space-y-4">
        <p>
          {{ politician?.description }}
        </p>

        <div class="flex mt-2 gap-2">
          <u-button to="https://example.com" variant="subtle">
            <icon name="i-fa7-brands-wikipedia-w" />
            Wikipedia
          </u-button>
        </div>
      </u-card>

      <!-- Funds -->
      <lazy-people-details-mis-used-funds hydrate-on-visible />

      <!-- Chart -->
      <u-card>
        <lazy-base-bar-chart hydrate-on-visible />
      </u-card>
    </div>
  </section>
</template>

<script setup lang="ts">
import { VueUseMotions } from '~/types/motion'

const politicians = usePoliticianFixture()
const politician = computed(() => politicians.value.data.politicians.at(0))
const { funds } = useFundsComposable(politician)
</script>
