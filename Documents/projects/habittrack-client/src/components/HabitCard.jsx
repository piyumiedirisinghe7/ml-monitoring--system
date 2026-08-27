function HabitCard({ name, streak, doneToday, onMarkDone }) {
  return (
    <div className="habit-card">
      <h3>{name}</h3>
      <p>Streak: {streak} days</p>
      <button onClick={onMarkDone} disabled={doneToday}>
        {doneToday ? 'Done for today ✓' : 'Mark done today'}
      </button>
    </div>
  )
}

export default HabitCard