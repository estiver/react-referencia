# Roadmap de estudo do projeto React

Este roteiro ajuda a entender o projeto por camadas e comparar com o projeto Angular equivalente.

## Como diferenciar framework e negocio

- Framework React: codigo que existe para renderizar, navegar e atualizar UI com React.
- Negocio da aplicacao: tarefas de estudo, status, conceito e estimativa.
- Ponte entre os dois: codigo que usa React para entregar a regra do negocio.

Exemplo:

- `useState`, `useMemo`, `useEffect`, `Routes` e `NavLink` sao recursos de framework/biblioteca.
- `StudyTask`, `TaskStatus`, `title`, `concept`, `estimate` e `todo` sao negocio.
- `TasksContext` e uma ponte: usa Context API para guardar tarefas do negocio.

## Mapa rapido dos arquivos

| Arquivo | Tipo | Por que existe |
| --- | --- | --- |
| `src/main.tsx` | Framework | Inicializa React, Router e Provider. |
| `src/App.tsx` | Ponte | Define layout, navegacao e rotas. |
| `src/types/task.ts` | Negocio | Define o formato das tarefas. |
| `src/state/TasksContext.tsx` | Ponte | Centraliza estado e acoes de tarefas. |
| `src/routes/FeatureRoute.tsx` | Framework | Simula um guard de rota. |
| `src/pages/TasksPage.tsx` | Ponte | Tela funcional com formulario, filtro e lista. |
| `src/pages/DashboardPage.tsx` | Ponte | Resumo calculado a partir das tarefas. |
| `src/pages/ConceptsPage.tsx` | Negocio | Conteudo didatico sobre os conceitos usados. |
| `src/components/StatusPill.tsx` | Ponte | Exibe status do negocio com classe visual. |
| `src/components/LifecycleDemo.tsx` | Framework | Demonstra render, effect, mount e cleanup. |
| `src/components/ConceptCard.tsx` | Ponte | Componente reutilizavel para conceitos. |
| `src/utils/statusLabel.ts` | Negocio | Traduz status internos para texto amigavel. |

## Fluxo de uma chamada na aplicacao

Ainda nao existe chamada HTTP externa. O fluxo atual e local:

1. Usuario interage com a tela.
2. JSX dispara um evento, como `onSubmit` ou `onChange`.
3. O componente recebe o evento.
4. O componente chama uma acao do `TasksContext`.
5. O provider altera o estado com `setTasks`.
6. React renderiza novamente os componentes afetados.
7. `useMemo` recalcula valores derivados quando dependencias mudam.
8. A tela mostra o novo estado.

Exemplo: adicionar tarefa.

1. Usuario preenche o formulario em `/tarefas`.
2. O formulario executa `onSubmit={handleSubmit}`.
3. `handleSubmit` valida os campos.
4. A tela chama `addTask(...)` vindo do contexto.
5. `TasksProvider` executa `setTasks`.
6. A lista e o painel passam a refletir o novo estado.

## Ordem recomendada de leitura

1. `README.md`
2. `src/main.tsx`
3. `src/App.tsx`
4. `src/types/task.ts`
5. `src/state/TasksContext.tsx`
6. `src/pages/TasksPage.tsx`
7. `src/components/StatusPill.tsx`
8. `src/pages/DashboardPage.tsx`
9. `src/pages/ConceptsPage.tsx`
10. `src/components/LifecycleDemo.tsx`
11. `src/routes/FeatureRoute.tsx`

## Como saber que voce entendeu

Voce provavelmente entendeu bem o projeto quando conseguir:

- explicar como uma rota vira uma tela renderizada;
- adicionar uma tarefa pelo formulario;
- explicar por que o estado esta no provider;
- diferenciar `useState`, `useMemo`, `useCallback` e `useEffect`;
- criar uma nova pagina com rota;
- comparar `useEffect` com hooks de ciclo de vida do Angular.
