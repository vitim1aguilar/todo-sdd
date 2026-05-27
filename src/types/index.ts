export type Priority = 'high' | 'medium' | 'low'
export type Status = 'pending' | 'completed'
export type FilterStatus = 'all' | 'pending' | 'completed'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: Status
  createdAt: string
  updatedAt: string
}

export interface TaskFormData {
  title: string
  description: string
  priority: Priority
}

export interface ValidationError {
  field: string
  message: string
}
