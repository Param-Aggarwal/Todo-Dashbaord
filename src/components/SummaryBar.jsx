import React from 'react'
import { useTasks } from '../context/TaskContext'

export default function SummaryBar(){
  const { tasks } = useTasks()
  const count = (s) => tasks.filter(t=>t.status===s).length

  return (
    <div className="summary">
      <div>Pending: <strong>{count('Pending')}</strong></div>
      <div>In Progress: <strong>{count('In Progress')}</strong></div>
      <div>Completed: <strong>{count('Completed')}</strong></div>
    </div>
  )
}
