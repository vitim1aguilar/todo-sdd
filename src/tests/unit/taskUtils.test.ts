import { describe, it, expect } from 'vitest'
import {
  validateTask,
  createTask,
  updateTask,
  toggleTask,
  filterTasks,
  sortByPriority,
} from '../../utils/taskUtils'
import type { Task } from '../../types'

// ─── Helpers ────────────────────────────────────────────────────────────────

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 'test-1',
    title: 'Tarefa de teste',
    description: '',
    priority: 'medium',
    status: 'pending',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  }
}

// ─── validateTask ────────────────────────────────────────────────────────────

describe('validateTask', () => {
  it('retorna erro quando título está vazio', () => {
    const errors = validateTask({ title: '', description: '', priority: 'medium' })
    expect(errors.some((e) => e.field === 'title')).toBe(true)
  })

  it('retorna erro quando título tem menos de 3 caracteres', () => {
    const errors = validateTask({ title: 'ab', description: '', priority: 'medium' })
    expect(errors.some((e) => e.field === 'title')).toBe(true)
  })

  it('retorna erro quando título excede 100 caracteres', () => {
    const errors = validateTask({ title: 'a'.repeat(101), description: '', priority: 'medium' })
    expect(errors.some((e) => e.field === 'title')).toBe(true)
  })

  it('retorna erro quando descrição excede 500 caracteres', () => {
    const errors = validateTask({ title: 'Válido', description: 'x'.repeat(501), priority: 'low' })
    expect(errors.some((e) => e.field === 'description')).toBe(true)
  })

  it('não retorna erros com dados válidos', () => {
    const errors = validateTask({ title: 'Título válido', description: 'Descrição', priority: 'high' })
    expect(errors).toHaveLength(0)
  })

  it('não retorna erros quando descrição está vazia', () => {
    const errors = validateTask({ title: 'Título ok', description: '', priority: 'low' })
    expect(errors).toHaveLength(0)
  })
})

// ─── createTask ──────────────────────────────────────────────────────────────

describe('createTask', () => {
  it('cria tarefa com status pending por padrão', () => {
    const task = createTask({ title: 'Nova tarefa', description: '', priority: 'high' })
    expect(task.status).toBe('pending')
  })

  it('faz trim no título', () => {
    const task = createTask({ title: '  Título com espaços  ', description: '', priority: 'low' })
    expect(task.title).toBe('Título com espaços')
  })

  it('gera id único', () => {
    const a = createTask({ title: 'Tarefa A', description: '', priority: 'medium' })
    const b = createTask({ title: 'Tarefa B', description: '', priority: 'medium' })
    expect(a.id).not.toBe(b.id)
  })

  it('lança erro se título for inválido', () => {
    expect(() => createTask({ title: '', description: '', priority: 'medium' })).toThrow()
  })

  it('define createdAt e updatedAt como datas ISO', () => {
    const task = createTask({ title: 'Tarefa válida', description: '', priority: 'medium' })
    expect(() => new Date(task.createdAt)).not.toThrow()
    expect(() => new Date(task.updatedAt)).not.toThrow()
  })
})

// ─── updateTask ──────────────────────────────────────────────────────────────

describe('updateTask', () => {
  it('atualiza o título da tarefa', () => {
    const task = makeTask({ title: 'Original' })
    const updated = updateTask(task, { title: 'Atualizado' })
    expect(updated.title).toBe('Atualizado')
  })

  it('atualiza a prioridade da tarefa', () => {
    const task = makeTask({ priority: 'low' })
    const updated = updateTask(task, { priority: 'high' })
    expect(updated.priority).toBe('high')
  })

  it('mantém os outros campos intactos', () => {
    const task = makeTask({ title: 'Tarefa', status: 'completed', id: 'xyz' })
    const updated = updateTask(task, { priority: 'high' })
    expect(updated.id).toBe('xyz')
    expect(updated.status).toBe('completed')
  })

  it('lança erro se novo título for inválido', () => {
    const task = makeTask()
    expect(() => updateTask(task, { title: '' })).toThrow()
  })
})

// ─── toggleTask ──────────────────────────────────────────────────────────────

describe('toggleTask', () => {
  it('muda status de pending para completed', () => {
    const task = makeTask({ status: 'pending' })
    expect(toggleTask(task).status).toBe('completed')
  })

  it('muda status de completed para pending', () => {
    const task = makeTask({ status: 'completed' })
    expect(toggleTask(task).status).toBe('pending')
  })

  it('não muta o objeto original', () => {
    const task = makeTask({ status: 'pending' })
    const toggled = toggleTask(task)
    expect(task.status).toBe('pending')
    expect(toggled.status).toBe('completed')
  })
})

// ─── filterTasks ─────────────────────────────────────────────────────────────

describe('filterTasks', () => {
  const tasks: Task[] = [
    makeTask({ id: '1', status: 'pending' }),
    makeTask({ id: '2', status: 'completed' }),
    makeTask({ id: '3', status: 'pending' }),
  ]

  it('retorna todas as tarefas com filtro "all"', () => {
    expect(filterTasks(tasks, 'all')).toHaveLength(3)
  })

  it('retorna apenas pendentes', () => {
    const result = filterTasks(tasks, 'pending')
    expect(result).toHaveLength(2)
    expect(result.every((t) => t.status === 'pending')).toBe(true)
  })

  it('retorna apenas concluídas', () => {
    const result = filterTasks(tasks, 'completed')
    expect(result).toHaveLength(1)
    expect(result[0].status).toBe('completed')
  })

  it('retorna array vazio se não houver correspondência', () => {
    const onlyPending: Task[] = [makeTask({ id: '1', status: 'pending' })]
    expect(filterTasks(onlyPending, 'completed')).toHaveLength(0)
  })
})

// ─── sortByPriority ───────────────────────────────────────────────────────────

describe('sortByPriority', () => {
  it('ordena alta > média > baixa', () => {
    const tasks: Task[] = [
      makeTask({ id: '1', priority: 'low' }),
      makeTask({ id: '2', priority: 'high' }),
      makeTask({ id: '3', priority: 'medium' }),
    ]
    const sorted = sortByPriority(tasks)
    expect(sorted[0].priority).toBe('high')
    expect(sorted[1].priority).toBe('medium')
    expect(sorted[2].priority).toBe('low')
  })

  it('não muta o array original', () => {
    const tasks: Task[] = [makeTask({ id: '1', priority: 'low' }), makeTask({ id: '2', priority: 'high' })]
    sortByPriority(tasks)
    expect(tasks[0].priority).toBe('low')
  })
})
