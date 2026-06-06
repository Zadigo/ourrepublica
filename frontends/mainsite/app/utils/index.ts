import type { CorruptionCase, Politician } from '~/types'

export * from './__fixtures__'

/**
 * Helper function to sum the total amount of misused funds from an array of corruption cases.
 * @param funds An array of corruption cases representing misused funds.
 */
export function sumFunds(funds: CorruptionCase[]) {
  return funds.map(fund => fund.amount).reduce((sum, amount) => sum + amount, 0)
}

/**
 * Helper function to sum the total amount of misused funds for a given politician.
 * @param politician The politician whose misused funds are to be summed.
 */
export function sumPoliticianFunds(politician: Politician) {
  return sumFunds(politician.misUsedFunds)
}
