/// <reference types="cypress" />

describe('Etapa 2 — Editar, Excluir, Prioridade, Filtro e Persistência', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
  })

  // ── Edição ────────────────────────────────────────────────────────────────

  context('Editar tarefa', () => {
    beforeEach(() => {
      cy.get('[data-testid="input-title"]').type('Tarefa original')
      cy.get('[data-testid="btn-submit"]').click()
    })

    it('abre o formulário de edição ao clicar em editar', () => {
      cy.get('[data-testid^="btn-edit-"]').first().click()
      cy.get('[data-testid="task-form"]').should('be.visible')
    })

    it('salva a edição com novo título', () => {
      cy.get('[data-testid^="btn-edit-"]').first().click()
      cy.get('[data-testid="input-title"]').clear().type('Tarefa editada')
      cy.get('[data-testid="btn-submit"]').click()
      cy.contains('Tarefa editada').should('be.visible')
      cy.contains('Tarefa original').should('not.exist')
    })

    it('cancela edição sem salvar', () => {
      cy.get('[data-testid^="btn-edit-"]').first().click()
      cy.get('[data-testid="input-title"]').clear().type('Título descartado')
      cy.get('[data-testid="btn-cancel"]').click()
      cy.contains('Tarefa original').should('be.visible')
      cy.contains('Título descartado').should('not.exist')
    })

    it('não salva edição com título inválido', () => {
      cy.get('[data-testid^="btn-edit-"]').first().click()
      cy.get('[data-testid="input-title"]').clear()
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid="error-title"]').should('be.visible')
    })
  })

  // ── Exclusão ──────────────────────────────────────────────────────────────

  context('Excluir tarefa', () => {
    it('remove a tarefa da lista', () => {
      cy.get('[data-testid="input-title"]').type('Tarefa a remover')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid^="btn-delete-"]').first().click()
      cy.contains('Tarefa a remover').should('not.exist')
      cy.get('[data-testid="empty-state"]').should('be.visible')
    })

    it('remove apenas a tarefa selecionada', () => {
      cy.get('[data-testid="input-title"]').type('Ficar')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid="input-title"]').type('Remover esta')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid^="btn-delete-"]').last().click()
      cy.contains('Ficar').should('be.visible')
      cy.contains('Remover esta').should('not.exist')
    })
  })

  // ── Prioridade ────────────────────────────────────────────────────────────

  context('Definir prioridade', () => {
    it('cadastra tarefa com prioridade alta', () => {
      cy.get('[data-testid="input-title"]').type('Tarefa urgente')
      cy.get('[data-testid="select-priority"]').select('high')
      cy.get('[data-testid="btn-submit"]').click()
      cy.contains('Alta').should('be.visible')
    })

    it('cadastra tarefa com prioridade baixa', () => {
      cy.get('[data-testid="input-title"]').type('Tarefa tranquila')
      cy.get('[data-testid="select-priority"]').select('low')
      cy.get('[data-testid="btn-submit"]').click()
      cy.contains('Baixa').should('be.visible')
    })

    it('ordena tarefas por prioridade (alta primeiro)', () => {
      cy.get('[data-testid="input-title"]').type('Baixa prio')
      cy.get('[data-testid="select-priority"]').select('low')
      cy.get('[data-testid="btn-submit"]').click()

      cy.get('[data-testid="input-title"]').type('Alta prio')
      cy.get('[data-testid="select-priority"]').select('high')
      cy.get('[data-testid="btn-submit"]').click()

      cy.get('[data-testid="task-list"] li').first().contains('Alta prio')
    })
  })

  // ── Filtro por status ─────────────────────────────────────────────────────

  context('Filtrar por status', () => {
    beforeEach(() => {
      cy.get('[data-testid="input-title"]').type('Pendente 1')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid="input-title"]').type('Concluída 1')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid^="checkbox-"]').last().check()
    })

    it('exibe todas as tarefas no filtro padrão', () => {
      cy.get('[data-testid="task-list"] li').should('have.length', 2)
    })

    it('filtra apenas tarefas pendentes', () => {
      cy.get('[data-testid="filter-pending"]').click()
      cy.get('[data-testid="task-list"] li').should('have.length', 1)
      cy.contains('Pendente 1').should('be.visible')
    })

    it('filtra apenas tarefas concluídas', () => {
      cy.get('[data-testid="filter-completed"]').click()
      cy.get('[data-testid="task-list"] li').should('have.length', 1)
      cy.contains('Concluída 1').should('be.visible')
    })

    it('volta a exibir todas ao clicar em "Todas"', () => {
      cy.get('[data-testid="filter-pending"]').click()
      cy.get('[data-testid="filter-all"]').click()
      cy.get('[data-testid="task-list"] li').should('have.length', 2)
    })
  })

  // ── Validação ─────────────────────────────────────────────────────────────

  context('Validação de campos obrigatórios', () => {
    it('bloqueia cadastro se título tiver menos de 3 chars', () => {
      cy.get('[data-testid="input-title"]').type('ab')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid="error-title"]').should('be.visible')
    })
  })

  // ── Persistência ──────────────────────────────────────────────────────────

  context('Persistência local', () => {
    it('persiste tarefas após recarregar a página', () => {
      cy.get('[data-testid="input-title"]').type('Tarefa persistente')
      cy.get('[data-testid="btn-submit"]').click()
      cy.reload()
      cy.contains('Tarefa persistente').should('be.visible')
    })

    it('persiste status de tarefa concluída após reload', () => {
      cy.get('[data-testid="input-title"]').type('Concluída persistente')
      cy.get('[data-testid="btn-submit"]').click()
      cy.get('[data-testid^="checkbox-"]').first().check()
      cy.reload()
      cy.get('[data-testid^="checkbox-"]').first().should('be.checked')
    })
  })
})
