import React, { useState } from 'react'
import { useTasks } from '../context/TaskContext'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import TaskFilters from '../components/TaskFilters'
import SummaryBar from '../components/SummaryBar'

export default function AllTasks(){
  const { tasks, filters } = useTasks()
  const [editing, setEditing] = useState(null)

  const filtered = tasks
    .filter(t => filters.status === 'All' ? true : t.status === filters.status)
    .sort((a,b) => filters.sort === 'dueDateAsc' ? new Date(a.dueDate)-new Date(b.dueDate) : new Date(b.dueDate)-new Date(a.dueDate))

  return (
    <div>
      <SummaryBar />
      <div className="toolbar">
        <TaskFilters />
        <button className="btn" onClick={()=>setEditing({})}>+ Add Task</button>
      </div>

      <div className="task-grid">
        {filtered.length ? filtered.map(t => <TaskCard key={t.id} task={t} onEdit={setEditing} />) : <p>No tasks found</p>}
      </div>

      {editing !== null && (
        <TaskForm
          key={editing?.id || 'new'}
          editTask={editing}
          onClose={() => setEditing(null)}
        />
      )}
    </div>
  )
}
