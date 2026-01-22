import { useCallback, useState } from 'react';
import { loadTasks, saveTasks } from '../utils/storage.js';

const createTask = (text) => ({
  id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
  text,
  completed: false,
  active: true,
  createdAt: Date.now()
});

export function useTasks() {
  const [tasks, setTasks] = useState(() => loadTasks());

  const persist = useCallback((next) => {
    setTasks(next);
    saveTasks(next);
  }, []);

  const addTask = useCallback(
    (text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      persist([...tasks, createTask(trimmed)]);
    },
    [persist, tasks]
  );

  const deleteTask = useCallback(
    (taskId) => {
      if (!confirm('Are you sure you want to delete this task?')) return;
      persist(tasks.filter((task) => task.id !== taskId));
    },
    [persist, tasks]
  );

  const toggleTaskCompletion = useCallback(
    (taskId) => {
      const next = tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      );
      persist(next);
    },
    [persist, tasks]
  );

  const toggleTaskActive = useCallback(
    (taskId) => {
      const next = tasks.map((task) => {
        if (task.id !== taskId) return task;
        if (task.completed) return task;
        return { ...task, active: !task.active };
      });
      persist(next);
    },
    [persist, tasks]
  );

  const updateTaskText = useCallback(
    (taskId, text) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      const next = tasks.map((task) =>
        task.id === taskId ? { ...task, text: trimmed } : task
      );
      persist(next);
    },
    [persist, tasks]
  );

  return {
    tasks,
    addTask,
    deleteTask,
    toggleTaskCompletion,
    toggleTaskActive,
    updateTaskText
  };
}