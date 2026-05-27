import { useState } from 'react'
import type { Task, TaskFormData, FilterStatus } from '../types'
import { createTask, updateTask, toggleTask, filterTasks, sortByPriority } from '../utils/taskUtils'
import { useLocalStorage } from './useLocalStorage'

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>([])
  const [filter, setFilter] = useState<FilterStatus>('all')
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  const addTask = (data: TaskFormData): void => {
    const task = createTask(data)
    setTasks([task, ...tasks])
  }

  const removeTask = (id: string): void => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const toggleComplete = (id: string): void => {
    setTasks(tasks.map((t) => (t.id === id ? toggleTask(t) : t)))
  }

  const saveEdit = (id: string, data: Partial<TaskFormData>): void => {
    setTasks(tasks.map((t) => (t.id === id ? updateTask(t, data) : t)))
    setEditingTask(null)
  }

  const startEdit = (task: Task): void => {
    setEditingTask(task)
  }

  const cancelEdit = (): void => {
    setEditingTask(null)
  }

  const visibleTasks = sortByPriority(filterTasks(tasks, filter))

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => t.status === 'pending').length,
    completed: tasks.filter((t) => t.status === 'completed').length,
  }

  return {
    tasks: visibleTasks,
    filter,
    setFilter,
    editingTask,
    addTask,
    removeTask,
    toggleComplete,
    saveEdit,
    startEdit,
    cancelEdit,
    counts,
  }
}
