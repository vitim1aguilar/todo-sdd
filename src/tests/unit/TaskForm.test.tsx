import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskForm } from '../../components/TaskForm'

describe('TaskForm', () => {
  it('renderiza o formulário corretamente', () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    expect(screen.getByTestId('input-title')).toBeInTheDocument()
    expect(screen.getByTestId('input-description')).toBeInTheDocument()
    expect(screen.getByTestId('select-priority')).toBeInTheDocument()
    expect(screen.getByTestId('btn-submit')).toBeInTheDocument()
  })

  it('exibe erro quando título está vazio ao submeter', async () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    await userEvent.click(screen.getByTestId('btn-submit'))
    expect(screen.getByTestId('error-title')).toBeInTheDocument()
  })

  it('exibe erro quando título tem menos de 3 caracteres', async () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    await userEvent.type(screen.getByTestId('input-title'), 'ab')
    await userEvent.click(screen.getByTestId('btn-submit'))
    expect(screen.getByTestId('error-title')).toBeInTheDocument()
  })

  it('chama onSubmit com dados corretos quando formulário é válido', async () => {
    const onSubmit = vi.fn()
    render(<TaskForm onSubmit={onSubmit} />)
    await userEvent.type(screen.getByTestId('input-title'), 'Minha tarefa')
    await userEvent.click(screen.getByTestId('btn-submit'))
    expect(onSubmit).toHaveBeenCalledOnce()
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Minha tarefa', priority: 'medium' })
    )
  })

  it('limpa o formulário após submit bem-sucedido', async () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    const input = screen.getByTestId('input-title') as HTMLInputElement
    await userEvent.type(input, 'Tarefa teste')
    await userEvent.click(screen.getByTestId('btn-submit'))
    expect(input.value).toBe('')
  })

  it('exibe botão cancelar quando onCancel é fornecido', () => {
    render(<TaskForm onSubmit={vi.fn()} onCancel={vi.fn()} />)
    expect(screen.getByTestId('btn-cancel')).toBeInTheDocument()
  })

  it('chama onCancel ao clicar em cancelar', async () => {
    const onCancel = vi.fn()
    render(<TaskForm onSubmit={vi.fn()} onCancel={onCancel} />)
    await userEvent.click(screen.getByTestId('btn-cancel'))
    expect(onCancel).toHaveBeenCalledOnce()
  })

  it('preenche campos iniciais com initialData', () => {
    render(
      <TaskForm
        onSubmit={vi.fn()}
        initialData={{ title: 'Título inicial', description: 'Desc', priority: 'high' }}
      />
    )
    const input = screen.getByTestId('input-title') as HTMLInputElement
    expect(input.value).toBe('Título inicial')
    const select = screen.getByTestId('select-priority') as HTMLSelectElement
    expect(select.value).toBe('high')
  })

  it('não exibe erro quando título for válido após submit inválido', async () => {
    render(<TaskForm onSubmit={vi.fn()} />)
    await userEvent.click(screen.getByTestId('btn-submit'))
    expect(screen.getByTestId('error-title')).toBeInTheDocument()
    await userEvent.type(screen.getByTestId('input-title'), 'Título válido agora')
    fireEvent.submit(screen.getByTestId('task-form'))
    expect(screen.queryByTestId('error-title')).not.toBeInTheDocument()
  })
})
