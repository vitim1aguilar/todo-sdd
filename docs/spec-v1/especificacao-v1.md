# Especificação v1 — To-Do SDD

**Versão:** 1.0  
**Data:** 2026-05-27  
**Status:** Aprovada

---

## 1. Visão Geral

Sistema de lista de tarefas (To-Do) para gerenciamento pessoal de atividades do dia a dia.

## 2. Escopo da Versão 1

Esta versão cobre os requisitos mínimos para uso do sistema:

- Cadastro de tarefas
- Listagem de tarefas
- Marcação de tarefas como concluídas

## 3. Requisitos Funcionais

| ID    | Descrição                                                  |
|-------|------------------------------------------------------------|
| RF-01 | O usuário deve poder cadastrar uma tarefa informando um título. |
| RF-02 | O sistema deve listar todas as tarefas cadastradas.         |
| RF-03 | O usuário deve poder marcar uma tarefa como concluída.      |
| RF-04 | Uma tarefa marcada como concluída deve ter indicação visual diferenciada. |

## 4. Requisitos Não Funcionais

| ID     | Descrição                              |
|--------|----------------------------------------|
| RNF-01 | Interface responsiva para uso em desktop. |
| RNF-02 | Tecnologia: React + TypeScript + Vite.  |

## 5. Critérios de Aceite (v1)

- **CA-01:** Ao preencher o título e clicar em "Adicionar", a tarefa aparece na lista.
- **CA-02:** A lista exibe todas as tarefas cadastradas na sessão.
- **CA-03:** Ao clicar no checkbox, o status da tarefa muda para concluída com estilo visual distinto.

## 6. Cenários de Uso Principais

**Cenário 1 — Cadastrar tarefa:**
> Usuário digita "Comprar pão" no campo título → clica em "Adicionar" → tarefa aparece na lista.

**Cenário 2 — Listar tarefas:**
> Usuário acessa a tela principal → visualiza todas as tarefas cadastradas na sessão.

**Cenário 3 — Concluir tarefa:**
> Usuário clica no checkbox da tarefa "Comprar pão" → tarefa recebe estilo riscado indicando conclusão.
