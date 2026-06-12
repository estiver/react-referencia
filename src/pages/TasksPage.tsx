import { type FormEvent, useMemo, useState } from 'react';
import { StatusPill } from '../components/StatusPill';
import { useTasks } from '../state/TasksContext';
import type { StudyTask, TaskStatus } from '../types/task';
import { statusLabel } from '../utils/statusLabel';

const statuses: TaskStatus[] = ['todo', 'doing', 'done'];

interface TaskFormState {
  title: string;
  concept: string;
  estimate: number;
}

const initialForm: TaskFormState = {
  title: '',
  concept: 'Componentes',
  estimate: 1,
};

export function TasksPage() {
  const { tasks, addTask, updateStatus, removeTask } = useTasks();
  const [filter, setFilter] = useState<TaskStatus | 'all'>('all');
  const [form, setForm] = useState<TaskFormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const filteredTasks = useMemo(() => {
    return filter === 'all' ? tasks : tasks.filter((task) => task.status === filter);
  }, [filter, tasks]);

  const titleInvalid = submitted && form.title.trim().length < 4;
  const estimateInvalid = submitted && (form.estimate < 1 || form.estimate > 24);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (form.title.trim().length < 4 || form.estimate < 1 || form.estimate > 24) {
      return;
    }

    addTask({
      title: form.title.trim(),
      concept: form.concept,
      estimate: form.estimate,
    });
    setForm(initialForm);
    setSubmitted(false);
  }

  function changeStatus(task: StudyTask, status: TaskStatus) {
    updateStatus(task.id, status);
  }

  return (
    <section className="tasks-layout">
      <form className="task-form" onSubmit={handleSubmit}>
        <div className="section-title">
          <p>Formulario controlado</p>
          <h1>Cadastro de tarefas de estudo</h1>
        </div>

        <label>
          Titulo
          <input
            type="text"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            placeholder="Ex: Estudar fetch"
          />
        </label>
        {titleInvalid ? <small className="error">Informe ao menos 4 caracteres.</small> : null}

        <label>
          Conceito
          <select
            value={form.concept}
            onChange={(event) => setForm({ ...form, concept: event.target.value })}
          >
            <option>Componentes</option>
            <option>Router</option>
            <option>Context</option>
            <option>Forms</option>
            <option>Hooks</option>
          </select>
        </label>

        <label>
          Estimativa em horas
          <input
            type="number"
            min="1"
            max="24"
            value={form.estimate}
            onChange={(event) =>
              setForm({ ...form, estimate: Number(event.target.value) })
            }
          />
        </label>
        {estimateInvalid ? <small className="error">Use um valor entre 1 e 24.</small> : null}

        <button type="submit">Adicionar tarefa</button>
      </form>

      <section className="task-list">
        <div className="list-toolbar">
          <div>
            <p>Hooks</p>
            <h2>Lista filtravel</h2>
          </div>
          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value as TaskStatus | 'all')}
          >
            <option value="all">Todos</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {statusLabel(status)}
              </option>
            ))}
          </select>
        </div>

        {filteredTasks.length > 0 ? (
          <div className="rows">
            {filteredTasks.map((task) => (
              <article className="task-row" key={task.id}>
                <div>
                  <StatusPill status={task.status} />
                  <h3>{task.title}</h3>
                  <p>
                    {task.concept} - {task.estimate}h
                  </p>
                </div>

                <div className="row-actions">
                  <select
                    value={task.status}
                    onChange={(event) =>
                      changeStatus(task, event.target.value as TaskStatus)
                    }
                    aria-label={`Alterar status de ${task.title}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {statusLabel(status)}
                      </option>
                    ))}
                  </select>
                  <button type="button" className="danger" onClick={() => removeTask(task.id)}>
                    Remover
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="empty">Nenhuma tarefa encontrada para este filtro.</p>
        )}
      </section>
    </section>
  );
}
