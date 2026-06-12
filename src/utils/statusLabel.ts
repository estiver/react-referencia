import type { TaskStatus } from '../types/task';

const labels: Record<TaskStatus, string> = {
  todo: 'A fazer',
  doing: 'Em andamento',
  done: 'Concluida',
};

export function statusLabel(status: TaskStatus) {
  return labels[status];
}
