/// <reference types="cypress" />

describe('Etapa 1 — Cadastrar, Listar e Concluir tarefas', () => {
  beforeEach(() => {
    cy.clearLocalStorage()
    cy.visit('/')
  })

  it('exibe estado vazio quando não há tarefas', () => {
    cy.get('[data-testid="empty-state"]').should('be.visible')
  })

  it('cadastra uma nova tarefa', () => {
    cy.get('[data-testid="input-title"]').type('Minha primeira tarefa')
    cy.get('[data-testid="btn-submit"]').click()
    cy.get('[data-testid="task-list"]').should('exist')
    cy.contains('Minha primeira tarefa').should('be.visible')
  })

  it('lista múltiplas tarefas cadastradas', () => {
    const tarefas = ['Tarefa Alpha', 'Tarefa Beta', 'Tarefa Gama']
    tarefas.forEach((t) => {
      cy.get('[data-testid="input-title"]').clear().type(t)
      cy.get('[data-testid="btn-submit"]').click()
    })
    cy.get('[data-testid="task-list"] li').should('have.length', 3)
  })

  it('marca tarefa como concluída', () => {
    cy.get('[data-testid="input-title"]').type('Tarefa para concluir')
    cy.get('[data-testid="btn-submit"]').click()
    cy.get('[data-testid^="checkbox-"]').first().check()
    cy.get('[data-testid^="task-item-"]').first().should('have.class', 'task-item--done')
  })

  it('desmarca uma tarefa concluída', () => {
    cy.get('[data-testid="input-title"]').type('Tarefa reversível')
    cy.get('[data-testid="btn-submit"]').click()
    cy.get('[data-testid^="checkbox-"]').first().check()
    cy.get('[data-testid^="checkbox-"]').first().uncheck()
    cy.get('[data-testid^="task-item-"]').first().should('not.have.class', 'task-item--done')
  })

  it('não cadastra tarefa com título vazio', () => {
    cy.get('[data-testid="btn-submit"]').click()
    cy.get('[data-testid="error-title"]').should('be.visible')
    cy.get('[data-testid="empty-state"]').should('be.visible')
  })
})
