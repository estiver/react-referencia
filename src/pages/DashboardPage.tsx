import { Link } from 'react-router-dom';
import { useTasks } from '../state/TasksContext';

export function DashboardPage() {
  const { total, completed, remainingEstimate } = useTasks();
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <>
      <section className="page-heading">
        <p>Projeto de estudo</p>
        <h1>Uma referencia React pequena, navegavel e alteravel.</h1>
        <Link to="/tarefas">Abrir tarefas</Link>
      </section>

      <section className="stats-grid" aria-label="Resumo">
        <article>
          <span>Total</span>
          <strong>{total}</strong>
        </article>
        <article>
          <span>Concluidas</span>
          <strong>{completed}</strong>
        </article>
        <article>
          <span>Horas restantes</span>
          <strong>{remainingEstimate}</strong>
        </article>
        <article>
          <span>Progresso</span>
          <strong>{progress}%</strong>
        </article>
      </section>

      <section className="reference-panel">
        <div>
          <h2>O que este projeto demonstra</h2>
          <p>
            A aplicacao usa componentes funcionais, React Router, Context API,
            useState, useMemo, useCallback, useEffect, formulario controlado e
            renderizacao condicional.
          </p>
        </div>
        <Link to="/conceitos">Ver mapa de conceitos</Link>
      </section>
    </>
  );
}
