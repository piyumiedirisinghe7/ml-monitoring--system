import { useContext } from 'react'
import HabitsContext from '../context/HabitsContext'

function StatsPage() {
  const { habits } = useContext(HabitsContext)

  const totalStreakDays = habits.reduce((sum, h) => sum + h.streak, 0)
  const doneToday = habits.filter((h) => h.doneToday).length

  return (
    <div>
      <h1>Stats</h1>
      <p>Total combined streak: {totalStreakDays} days</p>
      <p>Done today: {doneToday} of {habits.length}</p>
      <ul>
        {habits.map((habit) => (
          <li key={habit.id}>
            {habit.name} — {habit.streak} day streak
          </li>
        ))}
      </ul>
    </div>
  )
}

export default StatsPage