import type { TaskStatus } from '../types/task';
import { statusLabel } from '../utils/statusLabel';

interface StatusPillProps {
  status: TaskStatus;
}

export function StatusPill({ status }: StatusPillProps) {
  return <span className={`status-pill status-${status}`}>{statusLabel(status)}</span>;
}
