import React from 'react'
import { useTasks } from '../context/TaskContext'

export default function TaskFilters(){
  const { filters, setFilters } = useTasks()

  return (
    <div className="filters">
      <select value={filters.status} onChange={(e)=>setFilters({...filters, status: e.target.value})}>
        <option value="All">All</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
      </select>

      <select value={filters.sort} onChange={(e)=>setFilters({...filters, sort: e.target.value})}>
        <option value="dueDateAsc">Due Date ↑</option>
        <option value="dueDateDesc">Due Date ↓</option>
      </select>
    </div>
  )
}
