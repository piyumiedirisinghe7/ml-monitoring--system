import { createContext, useReducer, useEffect } from 'react'
import { fetchHabits } from '../api/habits'

const HabitsContext = createContext(null)

function habitsReducer(habits, action) {
  switch (action.type) {
    case 'SET_HABITS':
      return action.habits
    case 'MARK_DONE':
      return habits.map((habit) =>
        habit.id === action.id
          ? { ...habit, streak: habit.streak + 1, doneToday: true }
          : habit
      )
    default:
      return habits
  }
}

export function HabitsProvider({ children }) {
  const [habits, dispatch] = useReducer(habitsReducer, [])

  useEffect(() => {
    fetchHabits().then((data) => dispatch({ type: 'SET_HABITS', habits: data }))
  }, [])

  return (
    <HabitsContext.Provider value={{ habits, dispatch }}>
      {children}
    </HabitsContext.Provider>
  )
}

export default HabitsContext