import type { FilterStatus } from '../types'

interface FilterBarProps {
  current: FilterStatus
  counts: { all: number; pending: number; completed: number }
  onChange: (f: FilterStatus) => void
}

const FILTERS: { value: FilterStatus; label: string }[] = [
  { value: 'all', label: 'Todas' },
  { value: 'pending', label: 'Pendentes' },
  { value: 'completed', label: 'Concluídas' },
]

export function FilterBar({ current, counts, onChange }: FilterBarProps) {
  return (
    <nav className="filter-bar" aria-label="Filtrar tarefas">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          className={`filter-btn ${current === value ? 'filter-btn--active' : ''}`}
          onClick={() => onChange(value)}
          data-testid={`filter-${value}`}
          aria-pressed={current === value}
        >
          {label}
          <span className="filter-count">{counts[value]}</span>
        </button>
      ))}
    </nav>
  )
}
