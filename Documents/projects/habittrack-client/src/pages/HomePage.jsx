import { useContext } from 'react'
import HabitsContext from '../context/HabitsContext'
import HabitCard from '../components/HabitCard'

function HomePage() {
  const { habits, dispatch } = useContext(HabitsContext)

  const doneCount = habits.filter((h) => h.doneToday).length

  return (
    <div>
      <h1>HabitTrack</h1>
      <p>{doneCount} of {habits.length} done today</p>
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          name={habit.name}
          streak={habit.streak}
          doneToday={habit.doneToday || false}
          onMarkDone={() => dispatch({ type: 'MARK_DONE', id: habit.id })}
        />
      ))}
    </div>
  )
}

export default HomePage