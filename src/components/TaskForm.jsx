import React, { useState, useEffect, useRef } from 'react'
import { useTasks } from '../context/TaskContext'
import FormField from './FormField'

function todayISO() {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString().split("T")[0]
}

function formatDate(iso) {
  if (!iso) return ""
  const d = new Date(iso)
  return d.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

export default function TaskForm({ editTask, onClose }) {
  const { addTask, updateTask } = useTasks()
  const [errors, setErrors] = useState({})
  const dateRef = useRef()

  const [form, setForm] = useState(() => ({
    title: editTask?.title || "",
    description: editTask?.description || "",
    status: editTask?.status || "Pending",
    dueDate: editTask?.dueDate || "",
  }));
  
  useEffect(() => {
    document.body.classList.add("modal-open")
    return () => document.body.classList.remove("modal-open")
  }, [])

  const validate = () => {
    const e = {}

    if (!form.title.trim()) e.title = "Title is required"
    if (form.title.length > 100)
      e.title = "Title cannot exceed 100 characters"

    if (!form.dueDate) e.dueDate = "Due date is required"
    else if (new Date(form.dueDate) < new Date(todayISO()))
      e.dueDate = "Due date cannot be in the past"

    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return

    if (editTask) updateTask(editTask.id, form)
    else addTask(form)

    onClose()
  }

  const openCalendar = () => {
    if (dateRef.current?.showPicker) {
      dateRef.current.showPicker()
    }
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{editTask ? "Edit Task" : "Add Task"}</h2>

        <form onSubmit={handleSubmit} className="form">

          <FormField label="Title" required error={errors.title}>
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              maxLength={150}
            />
          </FormField>

          <FormField label="Description">
            <textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </FormField>

          <FormField label="Status">
            <select
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value })
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </FormField>

          <FormField label="Due Date" required error={errors.dueDate}>
            <div style={{ position: "relative" }}>
              <button
                type="button"
                className="date-button"
                onClick={openCalendar}
              >
                {form.dueDate
                  ? `Due Date: ${formatDate(form.dueDate)}`
                  : "Pick Date"}
                <span className="date-arrow">▾</span>
              </button>

              <input
                ref={dateRef}
                type="date"
                value={form.dueDate}
                min={todayISO()}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
                style={{
                  opacity: 0,
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 0,
                  height: 0,
                }}
              />
            </div>
          </FormField>

          <div className="form-actions">
            <button className="btn" type="submit">
              Save
            </button>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}
