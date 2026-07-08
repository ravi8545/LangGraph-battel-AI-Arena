const API_BASE = '/battle'

/**
 * Sends a problem to the backend and returns the battle result.
 * @param {string} problem - The user's question
 * @returns {Promise<{problem: string, solution_1: string, solution_2: string, judge: object}>}
 */
export async function startBattle(problem) {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ problem }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.error || `Server error: ${response.status}`)
  }

  return response.json()
}
