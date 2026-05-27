import { useState } from 'react'
import type { TaskFormData, Priority, ValidationError } from '../types'
import { validateTask, PRIORITY_LABELS } from '../utils/taskUtils'

interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void
  initialData?: TaskFormData
  submitLabel?: string
  onCancel?: () => void
}

const emptyForm: TaskFormData = { title: '', description: '', priority: 'medium' }

export function TaskForm({ onSubmit, initialData, submitLabel = 'Adicionar', onCancel }: TaskFormProps) {
  const [form, setForm] = useState<TaskFormData>(initialData ?? emptyForm)
  const [errors, setErrors] = useState<ValidationError[]>([])

  const fieldError = (field: string) => errors.find((e) => e.field === field)?.message

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateTask(form)
    if (errs.length > 0) { setErrors(errs); return }
    onSubmit(form)
    setForm(emptyForm)
    setErrors([])
  }

  return (
    <form onSubmit={handleSubmit} noValidate data-testid="task-form">
      <div className="form-group">
        <label htmlFor="title">Título *</label>
        <input
          id="title"
          data-testid="input-title"
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Nome da tarefa"
          aria-invalid={!!fieldError('title')}
        />
        {fieldError('title') && (
          <span className="error-msg" data-testid="error-title" role="alert">{fieldError('title')}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="description">Descrição</label>
        <textarea
          id="description"
          data-testid="input-description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Detalhes da tarefa (opcional)"
          rows={2}
        />
        {fieldError('description') && (
          <span className="error-msg" data-testid="error-description" role="alert">{fieldError('description')}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="priority">Prioridade</label>
        <select
          id="priority"
          data-testid="select-priority"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value as Priority })}
        >
          {(Object.entries(PRIORITY_LABELS) as [Priority, string][]).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" data-testid="btn-submit">{submitLabel}</button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel} data-testid="btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  )
}
