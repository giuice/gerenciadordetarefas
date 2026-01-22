---
description: "Task list for React + Tailwind migration"
---

# Tasks: React + Tailwind Migration

**Input**: Design documents from /specs/001-react-tailwind-migration/
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/

**Tests**: Not requested (manual smoke testing only).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: [ID] [P?] [Story] Description

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create Vite + React scaffold and entry wiring in package.json, vite.config.js, index.html, src/main.jsx, src/App.jsx
- [X] T002 [P] Configure Tailwind and PostCSS in tailwind.config.cjs and postcss.config.cjs
- [X] T003 [P] Add global Tailwind base styles in src/styles/index.css

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

- [X] T004 Implement LocalStorage adapter with migration in src/utils/storage.js
- [X] T005 Implement useTasks hook (CRUD + persistence) in src/hooks/useTasks.js

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Continuidade funcional com dados preservados (Priority: P1) 🎯 MVP

**Goal**: Manter paridade funcional com dados preservados em LocalStorage.

**Independent Test**: Carregar tarefas existentes do LocalStorage e executar criar, editar, concluir, pausar, retomar, filtrar e buscar com sucesso.

### Implementation for User Story 1

- [X] T006 [US1] Montar estado e handlers principais no App em src/App.jsx
- [X] T007 [P] [US1] Implementar lista de tarefas em src/components/TaskList.jsx
- [X] T008 [P] [US1] Implementar item de tarefa e ações (toggle, pause, edit, delete) em src/components/TaskItem.jsx
- [X] T009 [P] [US1] Implementar filtros em src/components/Filters.jsx
- [X] T010 [P] [US1] Implementar busca por texto em src/components/SearchBar.jsx
- [X] T011 [P] [US1] Implementar estatísticas/contagens em src/components/Stats.jsx
- [X] T012 [P] [US1] Implementar empty state em src/components/EmptyState.jsx
- [X] T013 [US1] Integrar fluxo de criação/edição e persistência em src/App.jsx e src/components/TaskItem.jsx
- [X] T014 [US1] Aplicar filtragem e busca com TaskListState em src/App.jsx

**Checkpoint**: User Story 1 completa e testável de forma independente

---

## Phase 4: User Story 2 - Visual moderno e legível em modo escuro (Priority: P2)

**Goal**: Modernizar a UI dark-first com hierarquia visual clara e foco visível.

**Independent Test**: Verificar contraste, hierarquia visual e estados de foco por teclado.

### Implementation for User Story 2

- [X] T015 [US2] Aplicar layout dark-first e tipografia base em src/App.jsx e src/styles/index.css
- [X] T016 [P] [US2] Estilizar TaskList em src/components/TaskList.jsx
- [X] T017 [P] [US2] Estilizar TaskItem e estados (ativo/pausado/concluído) em src/components/TaskItem.jsx
- [X] T018 [P] [US2] Estilizar filtros em src/components/Filters.jsx
- [X] T019 [P] [US2] Estilizar campo de busca e foco visível em src/components/SearchBar.jsx
- [X] T020 [US2] Ajustar tokens de contraste/foco em tailwind.config.cjs e src/styles/index.css

**Checkpoint**: User Story 2 completa e testável de forma independente

---

## Phase 5: User Story 3 - Experiência responsiva em desktop e tablet (Priority: P3)

**Goal**: Garantir responsividade em 1024px e 768px sem rolagem horizontal.

**Independent Test**: Validar layout em 1024px e 768px com ações principais acessíveis.

### Implementation for User Story 3

- [X] T021 [US3] Ajustar layout responsivo do topo e filtros em src/App.jsx
- [X] T022 [P] [US3] Ajustar responsividade da lista em src/components/TaskList.jsx
- [X] T023 [P] [US3] Ajustar responsividade do item (truncamento e espaçamentos) em src/components/TaskItem.jsx
- [X] T024 [US3] Ajustar responsividade de Stats e EmptyState em src/components/Stats.jsx e src/components/EmptyState.jsx

**Checkpoint**: User Story 3 completa e testável de forma independente

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Melhorias transversais e validações finais

- [X] T025 [P] Registrar checklist de smoke test e migração em specs/001-react-tailwind-migration/quickstart.md
- [X] T026 [P] Atualizar instruções de build/dev e notas de migração em README.md

---

## Dependencies & Execution Order

### Dependency Graph (User Story Completion Order)

- Setup → Foundational → {US1, US2, US3} → Polish

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
- **Polish (Phase 6)**: Depends on desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Starts after Foundational - no dependency on other stories
- **User Story 2 (P2)**: Starts after Foundational - can run in parallel with US1
- **User Story 3 (P3)**: Starts after Foundational - can run in parallel with US1/US2

### Parallel Opportunities

- Setup: T002 and T003 can run in parallel
- US1: T007–T012 can run in parallel (different components)
- US2: T016–T019 can run in parallel (different components)
- US3: T022 and T023 can run in parallel (different components)

---

## Parallel Example: User Story 1

- T007 (TaskList component)
- T008 (TaskItem component)
- T009 (Filters component)
- T010 (SearchBar component)
- T011 (Stats component)
- T012 (EmptyState component)

---

## Parallel Example: User Story 2

- T016 (TaskList styling)
- T017 (TaskItem styling)
- T018 (Filters styling)
- T019 (SearchBar styling)

---

## Parallel Example: User Story 3

- T022 (TaskList responsiveness)
- T023 (TaskItem responsiveness)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: User Story 1
4. Stop and validate User Story 1 independently

### Incremental Delivery

1. Setup + Foundational → foundation ready
2. Add User Story 1 → validate → demo
3. Add User Story 2 → validate → demo
4. Add User Story 3 → validate → demo

### Parallel Team Strategy

- After Foundational, different devs can handle US1, US2, US3 in parallel.
