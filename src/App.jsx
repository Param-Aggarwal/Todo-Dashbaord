import React from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import AllTasks from './pages/AllTasks'
import CompletedTasks from './pages/CompletedTasks'
import TaskProvider from './context/TaskContext'

export default function App(){
  return (
    <TaskProvider>
      <div className="app">
        <header className="topbar">
          <h1>Task Dashboard</h1>
          <nav>
            <NavLink to="/" end className={({isActive})=> isActive ? 'active' : ''}>All Tasks</NavLink>
            <NavLink to="/completed" className={({isActive})=> isActive ? 'active' : ''}>Completed</NavLink>
          </nav>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<AllTasks />} />
            <Route path="/completed" element={<CompletedTasks />} />
          </Routes>
        </main>
      </div>
    </TaskProvider>
  )
}
