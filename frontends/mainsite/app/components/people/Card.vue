<template>
  <u-card>
    <nuxt-link :to="`/people/${politician.id}`" class="block overflow-hidden rounded-lg">
      <nuxt-img src="/images/img1.jpg" class="hover:scale-125 transition-all duration-100 ease-in-out" />
    </nuxt-link>

    <div class="my-3">
      <nuxt-link :to="`/people/${politician.id}`">
        <h2 :title="politician.fullName" class="text-lg font-bold truncate">
          {{ politician.fullName }}
        </h2>
      </nuxt-link>
    </div>

    <div class="flex gap-2">
      <u-badge :label="politician.party" color="info" />
      <u-badge :label="politician.state" color="info" />   
      <u-badge :label="`${politician.misUsedFunds.length} cases`" color="info" />   
    </div>
  </u-card>
</template>

<script setup lang="ts">
import type { Politician } from '~/types'

defineProps<{
  politician: Politician
}>()
</script>
