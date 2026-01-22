import { useMemo, useState } from 'react';
import Filters from './components/Filters.jsx';
import SearchBar from './components/SearchBar.jsx';
import Stats from './components/Stats.jsx';
import TaskList from './components/TaskList.jsx';
import EmptyState from './components/EmptyState.jsx';
import { useTasks } from './hooks/useTasks.js';

const FILTERS = ['all', 'active', 'paused', 'completed'];

export default function App() {
  const {
    tasks,
    addTask,
    deleteTask,
    toggleTaskCompletion,
    toggleTaskActive,
    updateTaskText
  } = useTasks();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [newTaskText, setNewTaskText] = useState('');

  const filteredTasks = useMemo(() => {
    let next = tasks;

    if (filter === 'active') {
      next = next.filter((task) => !task.completed && task.active);
    } else if (filter === 'paused') {
      next = next.filter((task) => !task.completed && !task.active);
    } else if (filter === 'completed') {
      next = next.filter((task) => task.completed);
    }

    if (search.trim()) {
      const query = search.trim().toLowerCase();
      next = next.filter((task) => task.text.toLowerCase().includes(query));
    }

    return next;
  }, [tasks, filter, search]);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const paused = tasks.filter((task) => !task.completed && !task.active).length;
    const active = total - completed - paused;
    return { total, completed, paused, active };
  }, [tasks]);

  const handleAddTask = (event) => {
    event.preventDefault();
    const text = newTaskText.trim();
    if (!text) {
      alert('Please enter a task description');
      return;
    }
    addTask(text);
    setNewTaskText('');
  };

  return (
    <div className="min-h-screen bg-base px-4 py-10 text-slate-100">
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-3xl border border-border bg-surface p-6 shadow-xl sm:p-10">
        <header className="text-center">
          <h1 className="text-3xl font-semibold text-transparent bg-gradient-to-r from-accent to-accentStrong bg-clip-text">
            Task Manager
          </h1>
          <p className="mt-2 text-sm text-muted">Stay organized, stay productive</p>
        </header>

        <section className="rounded-2xl border border-border bg-surfaceAlt p-4 sm:p-5">
          <form
            className="flex flex-col gap-3 sm:flex-row"
            onSubmit={handleAddTask}
          >
            <label className="sr-only" htmlFor="task-input">
              Add a new task
            </label>
            <input
              id="task-input"
              type="text"
              value={newTaskText}
              onChange={(event) => setNewTaskText(event.target.value)}
              placeholder="Add a new task..."
              className="flex-1 rounded-xl border border-border bg-base px-4 py-3 text-sm text-slate-100 placeholder:text-muted shadow-inner"
              autoComplete="off"
            />
            <button
              type="submit"
              className="rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-base transition hover:bg-[#58a6ff] focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            >
              Add Task
            </button>
          </form>
        </section>

        <SearchBar value={search} onChange={setSearch} />
        <Filters filter={filter} options={FILTERS} onChange={setFilter} />

        <section className="rounded-2xl border border-border bg-surfaceAlt p-4 sm:p-6">
          {filteredTasks.length === 0 ? (
            <EmptyState filter={filter} search={search} />
          ) : (
            <TaskList
              tasks={filteredTasks}
              onToggleComplete={toggleTaskCompletion}
              onToggleActive={toggleTaskActive}
              onEdit={updateTaskText}
              onDelete={deleteTask}
            />
          )}
        </section>

        <Stats stats={stats} />
      </main>
    </div>
  );
}