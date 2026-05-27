import type { Task, TaskFormData, ValidationError, Priority, FilterStatus } from '../types'

export function generateId(): string {
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`
}

export function validateTask(data: TaskFormData): ValidationError[] {
  const errors: ValidationError[] = []

  if (!data.title || data.title.trim().length === 0) {
    errors.push({ field: 'title', message: 'O título é obrigatório.' })
  } else if (data.title.trim().length < 3) {
    errors.push({ field: 'title', message: 'O título deve ter pelo menos 3 caracteres.' })
  } else if (data.title.trim().length > 100) {
    errors.push({ field: 'title', message: 'O título deve ter no máximo 100 caracteres.' })
  }

  if (data.description && data.description.length > 500) {
    errors.push({ field: 'description', message: 'A descrição deve ter no máximo 500 caracteres.' })
  }

  const validPriorities: Priority[] = ['high', 'medium', 'low']
  if (!validPriorities.includes(data.priority)) {
    errors.push({ field: 'priority', message: 'Prioridade inválida.' })
  }

  return errors
}

export function createTask(data: TaskFormData): Task {
  const errors = validateTask(data)
  if (errors.length > 0) {
    throw new Error(errors[0].message)
  }
  const now = new Date().toISOString()
  return {
    id: generateId(),
    title: data.title.trim(),
    description: data.description?.trim() ?? '',
    priority: data.priority,
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  }
}

export function updateTask(task: Task, data: Partial<TaskFormData>): Task {
  const merged: TaskFormData = {
    title: data.title ?? task.title,
    description: data.description ?? task.description,
    priority: data.priority ?? task.priority,
  }
  const errors = validateTask(merged)
  if (errors.length > 0) throw new Error(errors[0].message)
  return {
    ...task,
    ...merged,
    title: merged.title.trim(),
    description: merged.description?.trim() ?? '',
    updatedAt: new Date().toISOString(),
  }
}

export function toggleTask(task: Task): Task {
  return {
    ...task,
    status: task.status === 'pending' ? 'completed' : 'pending',
    updatedAt: new Date().toISOString(),
  }
}

export function filterTasks(tasks: Task[], filter: FilterStatus): Task[] {
  if (filter === 'all') return tasks
  return tasks.filter((t) => t.status === filter)
}

export function sortByPriority(tasks: Task[]): Task[] {
  const order: Record<Priority, number> = { high: 0, medium: 1, low: 2 }
  return [...tasks].sort((a, b) => order[a.priority] - order[b.priority])
}

export const PRIORITY_LABELS: Record<Priority, string> = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
}
