import React from 'react'
import { useTasks } from '../context/TaskContext'

export default function TaskCard({ task, onEdit }){
  const { deleteTask } = useTasks()

  return (
    <div className="task-card">
      <div className="task-top">
        <h4 className="task-title">{task.title}</h4>
        <div className="badges">
          <span className={'status '+task.status.replace(/\s+/g,'-').toLowerCase()}>{task.status}</span>
          <small>Due: {task.dueDate}</small>
        </div>
      </div>

      <p className="desc">{task.description}</p>

      <div className="actions">
        <button onClick={() => onEdit(task)} className="btn">Edit</button>
        <button onClick={() => deleteTask(task.id)} className="btn btn-danger">Delete</button>
      </div>
    </div>
  )
}
