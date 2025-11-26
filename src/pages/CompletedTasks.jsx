import React from 'react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'

export default function CompletedTasks(){
  const { tasks } = useTasks()
  const completed = tasks.filter(t=>t.status==='Completed')

  return (
    <div>
      <h2>Completed Tasks</h2>
      <div className="task-grid">
        {completed.length ? completed.map(t=> <TaskCard key={t.id} task={t} />) : <p>No completed tasks</p>}
      </div>
    </div>
  )
}
