import type { Task } from '../types'
import { PRIORITY_LABELS } from '../utils/taskUtils'
import { TaskForm } from './TaskForm'
import type { TaskFormData } from '../types'

interface TaskItemProps {
  task: Task
  isEditing: boolean
  onToggle: () => void
  onDelete: () => void
  onEdit: () => void
  onSave: (data: Partial<TaskFormData>) => void
  onCancelEdit: () => void
}

export function TaskItem({ task, isEditing, onToggle, onDelete, onEdit, onSave, onCancelEdit }: TaskItemProps) {
  if (isEditing) {
    return (
      <li className="task-item task-item--editing" data-testid={`task-item-${task.id}`}>
        <TaskForm
          initialData={{ title: task.title, description: task.description, priority: task.priority }}
          onSubmit={(data) => onSave(data)}
          submitLabel="Salvar"
          onCancel={onCancelEdit}
        />
      </li>
    )
  }

  return (
    <li
      className={`task-item task-item--${task.priority} ${task.status === 'completed' ? 'task-item--done' : ''}`}
      data-testid={`task-item-${task.id}`}
    >
      <input
        type="checkbox"
        checked={task.status === 'completed'}
        onChange={onToggle}
        aria-label={`Marcar "${task.title}" como ${task.status === 'completed' ? 'pendente' : 'concluída'}`}
        data-testid={`checkbox-${task.id}`}
      />

      <div className="task-content">
        <span className="task-title" data-testid={`task-title-${task.id}`}>{task.title}</span>
        {task.description && (
          <span className="task-description">{task.description}</span>
        )}
        <span className={`priority-badge priority-badge--${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
      </div>

      <div className="task-actions">
        <button
          onClick={onEdit}
          aria-label="Editar tarefa"
          data-testid={`btn-edit-${task.id}`}
          className="btn-icon"
        >
          ✏️
        </button>
        <button
          onClick={onDelete}
          aria-label="Excluir tarefa"
          data-testid={`btn-delete-${task.id}`}
          className="btn-icon btn-icon--danger"
        >
          🗑️
        </button>
      </div>
    </li>
  )
}
