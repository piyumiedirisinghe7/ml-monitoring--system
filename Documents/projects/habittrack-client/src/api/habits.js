import mockHabits from '../data/mockHabits'

export async function fetchHabits() {
  // Session 2: replace this with a real fetch('/api/habits')
  return Promise.resolve(mockHabits)
}