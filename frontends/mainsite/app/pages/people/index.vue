<template>
  <section id="people" class="max-w-6xl px-5 mx-auto mt-(--navbar-height) py-10">
    <div class="grid grid-cols-12 gap-2">
      <!-- Filter -->
      <header class="col-span-12">
        <u-card>
          <u-input v-model="searchTerm" placeholder="Search for a politician..." />
          <u-select v-model="sortBy" :items="['firstname', 'lastname']" icon="lucide-arrow-up-a-z" class="w-60" />

          <u-separator class="my-4" />

          <div class="flex justify-between">
            <div id="display" class="space-x-2">
              <u-button :variant="selectedDisplay === 'list' ? 'subtle' : 'outline'" @click="selectedDisplay = 'list'">
                <icon name="lucide-table" />
              </u-button>
    
              <u-button :variant="selectedDisplay === 'group' ? 'subtle' : 'outline'" @click="selectedDisplay = 'group'">
                <icon name="lucide-group" />
              </u-button>

              <u-select v-if="selectedDisplay === 'group'" v-model="groupBy" :items="groupNames" class="w-60" />
            </div>
          </div>
        </u-card>
      </header>

      <!-- People -->
      <transition
        mode="out-in"
        enter-active-class="transition-opacity duration-500"
        leave-active-class="transition-opacity duration-500"
      >
        <people-displays-list v-if="selectedDisplay === 'list'" :politicians="sortedValues" />
        <people-displays-group v-else />
      </transition>
    </div>
  </section>
</template>

<script setup lang="ts">
const politicians = usePoliticianFixture()
const { searchTerm, searched } = useSearchPoliticianComposable(politicians)
const { sortBy, sortedValues } = useSortPoliticianComposable(searched)
const { groupNames, groupBy } = useGroupingComposable(sortedValues)

const selectedDisplay = ref<'list' | 'group'>('list')
</script>
