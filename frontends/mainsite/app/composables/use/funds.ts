import type { AccordionItem } from "@nuxt/ui"
import type { CorruptionCase, Politician } from "~/types"

const [useFundsComposable, _useFundsStore] = createInjectionState((politician: Ref<Politician>) => {
  const funds = computed(() => politician.value?.misUsedFunds || [])
  
  const search = ref<string>('')

  const searchedFunds = computed(() => {
    if (isDefined(search) && search.value.trim() !== '') {
      return funds.value.filter((fund) => {
        return (
          fund.title.toLowerCase().includes(search.value.toLowerCase()) ||
          fund.description.toLowerCase().includes(search.value.toLowerCase())
        )
      })
    } else {
      return funds.value
    }
  })

  const sortBy = ref<keyof Pick<CorruptionCase, 'title' | 'amount' | 'date'>>('title')

  const sortedFunds = computed(() => {
    return searchedFunds.value.sort((a, b) => {
      if (sortBy.value === 'amount') {
        return b.amount - a.amount
      } else if (sortBy.value === 'date') {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else {
        return a.title.localeCompare(b.title)
      }
    })
  })

  const accordionItems = computed(() => {
    return sortedFunds.value.map(fund => ({
      label: `${fund.title} (${fund.amount}€)`,
      icon: 'lucide-alert-triangle',
      content: fund.description
    })) as AccordionItem[]
  })

  return {
    funds,
    search,
    sortBy,
    sortedFunds,
    accordionItems
  }
})

export { useFundsComposable }

export function useFundsStore() {
  const store = _useFundsStore()
  if (!store) {
    throw new Error('useFundsStore must be used within a provider.')
  }
  return store
}

export function useCorruptionCasesStatisticsComposable(corruptionCases: MaybeRef<CorruptionCase[]>) {
  const _corruptionCases = toRef(corruptionCases)
  
  const totalAmount = computed(() => sumFunds(_corruptionCases.value))
  const totalCases = computed(() => _corruptionCases.value.length)
  const averageAmount = usePrecision(() => totalCases.value > 0 ? totalAmount.value / totalCases.value : 0, 2)

  return {
    totalAmount,
    totalCases,
    averageAmount
  }
}

export type AggregatedFundsData = Pick<Politician, 'id' | 'fullName'> & Pick<CorruptionCase, 'amount'>

export function useAggregatedFundsDataComposable(politicians: MaybeRef<Politician[]>) {
  const _politicians = toRef(politicians)
  
  const aggregatedData = computed<AggregatedFundsData[]>(() => {
    return _politicians.value.map(politician => {
      return {
        id: politician.id,
        fullName: politician.fullName,
        amount: sumPoliticianFunds(politician)
      }
    })
  })

  return {
    aggregatedData
  }
}
