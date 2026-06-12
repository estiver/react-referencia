import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import type { StudyTask, TaskStatus } from '../types/task';

const initialTasks: StudyTask[] = [
  {
    id: 1,
    title: 'Criar componentes reutilizaveis',
    concept: 'Componentes',
    status: 'done',
    estimate: 2,
  },
  {
    id: 2,
    title: 'Configurar rotas com React Router',
    concept: 'Router',
    status: 'doing',
    estimate: 3,
  },
  {
    id: 3,
    title: 'Validar formulario controlado',
    concept: 'Forms',
    status: 'todo',
    estimate: 2,
  },
];

interface TasksContextValue {
  tasks: StudyTask[];
  total: number;
  completed: number;
  remainingEstimate: number;
  addTask: (task: Omit<StudyTask, 'id' | 'status'>) => void;
  updateStatus: (id: number, status: TaskStatus) => void;
  removeTask: (id: number) => void;
}

const TasksContext = createContext<TasksContextValue | null>(null);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<StudyTask[]>(initialTasks);

  const addTask = useCallback((task: Omit<StudyTask, 'id' | 'status'>) => {
    setTasks((currentTasks) => {
      const nextId = Math.max(0, ...currentTasks.map((item) => item.id)) + 1;

      return [
        ...currentTasks,
        {
          ...task,
          id: nextId,
          status: 'todo',
        },
      ];
    });
  }, []);

  const updateStatus = useCallback((id: number, status: TaskStatus) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }, []);

  const removeTask = useCallback((id: number) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
  }, []);

  const value = useMemo<TasksContextValue>(() => {
    const completed = tasks.filter((task) => task.status === 'done').length;
    const remainingEstimate = tasks
      .filter((task) => task.status !== 'done')
      .reduce((sum, task) => sum + task.estimate, 0);

    return {
      tasks,
      total: tasks.length,
      completed,
      remainingEstimate,
      addTask,
      updateStatus,
      removeTask,
    };
  }, [addTask, removeTask, tasks, updateStatus]);

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks deve ser usado dentro de TasksProvider');
  }

  return context;
}
