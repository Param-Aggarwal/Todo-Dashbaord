import React, { createContext, useContext, useEffect, useState } from 'react'
import sample from '../data/sampleTasks.json'

const TaskContext = createContext()
export const useTasks = () => useContext(TaskContext)

export default function TaskProvider({ children }){
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem('tasks')
    return stored ? JSON.parse(stored) : sample
  })

  const [filters, setFilters] = useState({
    status: 'All',
    sort: 'dueDateAsc'
  })

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (task) => {
    const toAdd = { ...task, id: Date.now() }
    setTasks((s) => [...s, toAdd])
  }

  const updateTask = (id, updated) => {
    setTasks((s) => s.map(t => t.id === id ? { ...t, ...updated } : t))
  }

  const deleteTask = (id) => {
    setTasks((s) => s.filter(t => t.id !== id))
  }

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask, filters, setFilters }}>
      {children}
    </TaskContext.Provider>
  )
}
