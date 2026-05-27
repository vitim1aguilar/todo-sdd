import { useTasks } from './hooks/useTasks'
import { TaskForm } from './components/TaskForm'
import { TaskItem } from './components/TaskItem'
import { FilterBar } from './components/FilterBar'
import './App.css'

export default function App() {
  const {
    tasks,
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
  } = useTasks()

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 To-Do SDD</h1>
        <p className="app-subtitle">Spec Driven Development — Lista de Tarefas</p>
      </header>

      <main className="app-main">
        <section className="add-section" aria-label="Adicionar tarefa">
          <h2>Nova Tarefa</h2>
          <TaskForm onSubmit={addTask} />
        </section>

        <section className="list-section" aria-label="Lista de tarefas">
          <div className="list-header">
            <h2>Tarefas</h2>
            <FilterBar current={filter} counts={counts} onChange={setFilter} />
          </div>

          {tasks.length === 0 ? (
            <p className="empty-state" data-testid="empty-state">
              {filter === 'all' ? 'Nenhuma tarefa cadastrada ainda.' : `Nenhuma tarefa ${filter === 'pending' ? 'pendente' : 'concluída'}.`}
            </p>
          ) : (
            <ul className="task-list" data-testid="task-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  isEditing={editingTask?.id === task.id}
                  onToggle={() => toggleComplete(task.id)}
                  onDelete={() => removeTask(task.id)}
                  onEdit={() => startEdit(task)}
                  onSave={(data) => saveEdit(task.id, data)}
                  onCancelEdit={cancelEdit}
                />
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
