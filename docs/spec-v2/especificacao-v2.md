# Especificação v2 — To-Do SDD

**Versão:** 2.0  
**Data:** 2026-05-27  
**Status:** Aprovada  
**Baseada em:** Especificação v1

---

## 1. Visão Geral

Evolução da aplicação To-Do com funcionalidades completas de gestão de tarefas, incluindo edição, exclusão, priorização, filtragem por status, validação de campos obrigatórios e persistência local de dados.

---

## 2. Funcionalidades Implementadas (v2)

### 2.1 Cadastrar tarefa (evolução de RF-01)

O usuário pode cadastrar uma tarefa informando:

- **Título** *(obrigatório)* — texto de 3 a 100 caracteres
- **Descrição** *(opcional)* — texto de até 500 caracteres
- **Prioridade** *(obrigatório)* — Alta, Média ou Baixa (padrão: Média)

### 2.2 Listar tarefas

- Exibe todas as tarefas cadastradas, ordenadas por prioridade (Alta → Média → Baixa)
- Quando não há tarefas, exibe mensagem de estado vazio
- Exibe badges de prioridade com cores distintas

### 2.3 Marcar como concluída / pendente (toggle)

- Checkbox alterna o status da tarefa entre `pending` e `completed`
- Tarefa concluída recebe estilo visual com texto riscado e opacidade reduzida

### 2.4 Editar tarefa

- Botão de edição converte o item em formulário inline
- Permite alterar título, descrição e prioridade
- Reaproveitamento do mesmo componente `TaskForm`
- Botão "Cancelar" descarta as alterações

### 2.5 Excluir tarefa

- Botão de exclusão remove a tarefa permanentemente da lista
- A exclusão é imediata, sem confirmação (comportamento esperado para MVP)

### 2.6 Definir prioridade

- Três níveis: Alta, Média, Baixa
- Indicador visual via badge colorido em cada item da lista
- Borda lateral colorida por prioridade na listagem
- Lista sempre ordenada: Alta → Média → Baixa

### 2.7 Filtrar por status

- Filtro "Todas" (padrão), "Pendentes", "Concluídas"
- Contadores exibidos em cada botão de filtro
- Filtro ativo destacado visualmente

### 2.8 Validar campos obrigatórios

- Título vazio → mensagem de erro: *"O título é obrigatório."*
- Título < 3 chars → mensagem de erro: *"O título deve ter pelo menos 3 caracteres."*
- Título > 100 chars → mensagem de erro: *"O título deve ter no máximo 100 caracteres."*
- Descrição > 500 chars → mensagem de erro: *"A descrição deve ter no máximo 500 caracteres."*
- Erros exibidos abaixo do campo inválido com atributo `role="alert"`

### 2.9 Persistir dados localmente

- Dados armazenados no `localStorage` do navegador
- Tarefas recuperadas automaticamente ao recarregar a página
- Chave de armazenamento: `todo_sdd_tasks`

---

## 3. Regras de Negócio

| ID    | Regra                                                                 |
|-------|-----------------------------------------------------------------------|
| RN-01 | Toda tarefa criada inicia com status `pending`.                       |
| RN-02 | O título da tarefa é obrigatório e deve ter entre 3 e 100 caracteres. |
| RN-03 | A descrição é opcional e deve ter no máximo 500 caracteres.           |
| RN-04 | A prioridade padrão é `medium` caso não seja selecionada.             |
| RN-05 | A listagem é sempre ordenada por prioridade (Alta > Média > Baixa).   |
| RN-06 | A exclusão de uma tarefa é permanente e imediata.                     |
| RN-07 | O estado das tarefas persiste entre sessões via localStorage.         |
| RN-08 | Apenas uma tarefa pode ser editada por vez (edição inline exclusiva). |

---

## 4. Critérios de Aceite (v2)

| ID    | Critério                                                                            |
|-------|-------------------------------------------------------------------------------------|
| CA-01 | Tarefa com título válido é adicionada à lista ao submeter o formulário.             |
| CA-02 | Título vazio ou inválido bloqueia o cadastro e exibe mensagem de erro.              |
| CA-03 | Checkbox alterna o status entre pendente e concluído com indicação visual.          |
| CA-04 | Botão editar abre formulário com dados atuais da tarefa.                            |
| CA-05 | Ao salvar a edição, a tarefa exibe os novos dados.                                  |
| CA-06 | Cancelar edição restaura os dados originais sem alterar a tarefa.                   |
| CA-07 | Botão excluir remove a tarefa da lista permanentemente.                             |
| CA-08 | Badge de prioridade exibe o nível correto com cor correspondente.                   |
| CA-09 | Filtro "Pendentes" exibe apenas tarefas com status `pending`.                       |
| CA-10 | Filtro "Concluídas" exibe apenas tarefas com status `completed`.                    |
| CA-11 | Filtro "Todas" exibe todas as tarefas independente do status.                       |
| CA-12 | Tarefas persistem após recarregar a página (localStorage).                          |

---

## 5. Cenários de Uso (v2)

**Cenário 1 — Cadastrar com prioridade:**
> Usuário digita "Revisar relatório" → seleciona prioridade Alta → clica "Adicionar" → tarefa aparece no topo da lista com badge vermelho "Alta".

**Cenário 2 — Tentar cadastrar sem título:**
> Usuário clica "Adicionar" sem preencher título → mensagem de erro "*O título é obrigatório.*" aparece abaixo do campo.

**Cenário 3 — Editar tarefa:**
> Usuário clica no ícone ✏️ → formulário inline abre com dados atuais → usuário altera o título → clica "Salvar" → tarefa exibe o novo título.

**Cenário 4 — Filtrar por concluídas:**
> Usuário conclui 2 tarefas → clica em "Concluídas" → lista exibe apenas as 2 concluídas.

**Cenário 5 — Persistência:**
> Usuário cadastra 3 tarefas → fecha o navegador → reabre → as 3 tarefas estão disponíveis.

---

## 6. Modelo de Dados

```typescript
interface Task {
  id: string         // gerado automaticamente (timestamp + random)
  title: string      // 3 a 100 chars, obrigatório
  description: string // 0 a 500 chars, opcional
  priority: 'high' | 'medium' | 'low'
  status: 'pending' | 'completed'
  createdAt: string  // ISO 8601
  updatedAt: string  // ISO 8601
}
```

---

## 7. Stack Técnica

| Camada       | Tecnologia                     |
|--------------|-------------------------------|
| UI           | React 18 + TypeScript          |
| Build        | Vite 5                         |
| Testes unit. | Vitest + Testing Library       |
| Testes E2E   | Cypress 13                     |
| Persistência | localStorage (nativo)          |

---

## 8. Uso de IA no Desenvolvimento

A ferramenta de IA (Claude/ChatGPT/Copilot) foi utilizada para:

- **Refinamento da especificação:** geração das regras de negócio e critérios de aceite a partir dos requisitos brutos
- **Geração de código:** implementação dos hooks `useTasks` e `useLocalStorage`, componentes e utilitários
- **Criação de testes:** geração dos cenários de teste unitário e E2E a partir dos critérios de aceite
- **Validação de cenários:** revisão dos cenários de uso para identificar casos extremos não cobertos

> *Princípio SDD aplicado: a especificação detalhada permitiu que a IA gerasse código correto na primeira tentativa, reduzindo retrabalho e ambiguidades.*
