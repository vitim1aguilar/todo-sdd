# To-Do SDD — Spec Driven Development

Aplicação de lista de tarefas desenvolvida com **Spec Driven Development (SDD)**, demonstrando como a qualidade da especificação influencia diretamente a implementação, os testes e o uso de IA no processo de desenvolvimento.

---

## Stack

- **React 18** + **TypeScript**
- **Vite 5** (build e dev server)
- **Vitest** + **Testing Library** (testes unitários)
- **Cypress 13** (testes E2E)
- **localStorage** (persistência local)

---

## Como executar

### Pré-requisitos

- Node.js 18+
- npm 9+

### Instalação

```bash
git clone https://github.com/seu-usuario/todo-sdd.git
cd todo-sdd
npm install
```

### Desenvolvimento

```bash
npm run dev
# Acesse http://localhost:5173
```

### Build de produção

```bash
npm run build
npm run preview
```

---

## Testes

### Testes unitários (Vitest)

```bash
# Executar uma vez
npm test

# Modo watch
npm run test:watch

# Com cobertura
npm run test:coverage

# Interface visual
npm run test:ui
```

Os testes unitários cobrem:

- `validateTask` — validação de campos obrigatórios e limites de caracteres
- `createTask` — criação de tarefas com regras de negócio
- `updateTask` — edição e imutabilidade
- `toggleTask` — alternância de status
- `filterTasks` — filtragem por status
- `sortByPriority` — ordenação por prioridade
- `TaskForm` — comportamento do formulário (validação, submit, cancelar)

### Testes E2E (Cypress)

> Requer a aplicação rodando: `npm run dev`

```bash
# Abrir interface interativa
npm run cypress:open

# Executar em modo headless
npm run cypress:run
```

Os testes E2E cobrem:

- **`etapa1.cy.ts`** — cadastrar, listar e concluir tarefas
- **`etapa2.cy.ts`** — editar, excluir, definir prioridade, filtrar por status, validação e persistência

---

## Estrutura do projeto

```
todo-sdd/
├── src/
│   ├── components/       # TaskForm, TaskItem, FilterBar
│   ├── hooks/            # useTasks, useLocalStorage
│   ├── utils/            # taskUtils (lógica de negócio pura)
│   ├── types/            # interfaces TypeScript
│   └── tests/
│       └── unit/         # testes Vitest
├── cypress/
│   └── e2e/              # testes Cypress
│       ├── etapa1.cy.ts
│       └── etapa2.cy.ts
├── docs/
│   ├── spec-v1/          # especificacao-v1.md
│   └── spec-v2/          # especificacao-v2.md
└── README.md
```

---

## Funcionalidades

| Funcionalidade            | v1 | v2 |
|---------------------------|----|----|
| Cadastrar tarefa          | ✅  | ✅  |
| Listar tarefas            | ✅  | ✅  |
| Marcar como concluída     | ✅  | ✅  |
| Editar tarefa             | —  | ✅  |
| Excluir tarefa            | —  | ✅  |
| Definir prioridade        | —  | ✅  |
| Filtrar por status        | —  | ✅  |
| Validar campos            | —  | ✅  |
| Persistir dados (localStorage) | — | ✅ |

---

## Reflexão — Como a evolução da especificação impactou o desenvolvimento

### Impacto no desenvolvimento

Na **Etapa 1**, a especificação simples (apenas título e status) resultou em código direto, mas deixou lacunas importantes: não havia regras claras sobre validação, persistência ou estrutura de dados. Isso exigiu decisões ad hoc durante a implementação.

Na **Etapa 2**, a especificação detalhada — com regras de negócio explícitas, critérios de aceite mensuráveis e modelo de dados formal — eliminou ambiguidades antes mesmo de começar a codar. O comportamento esperado de cada funcionalidade estava documentado, o que acelerou a implementação e reduziu retrabalho.

### Impacto no uso da IA

Com uma especificação vaga (v1), a IA precisava fazer suposições e completar lacunas, gerando código genérico com comportamentos não especificados. Havia maior chance de divergência entre o que foi pedido e o que foi gerado.

Com a especificação completa (v2), os prompts ficaram mais precisos e a IA conseguiu gerar código alinhado às regras de negócio na primeira tentativa. Exemplos concretos:

- A regra *"título entre 3 e 100 caracteres"* gerou diretamente a função `validateTask` com os limites corretos
- Os critérios de aceite foram convertidos diretamente em casos de teste do Vitest e do Cypress
- O modelo de dados TypeScript foi gerado diretamente da seção "Modelo de Dados" da especificação

### Conclusão

O **SDD demonstrou que qualidade de especificação = qualidade de resultado com IA**. Especificações precisas não apenas orientam o desenvolvedor, mas funcionam como "prompt engenharia implícita" — quanto mais clara a spec, mais útil e direta a IA se torna no processo.

---

## Documentação

- [Especificação v1](./docs/spec-v1/especificacao-v1.md)
- [Especificação v2](./docs/spec-v2/especificacao-v2.md)
