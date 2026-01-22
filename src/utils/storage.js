const STORAGE_KEY = 'taskManagerTasks';

const normalizeTask = (task) => ({
  ...task,
  active: typeof task.active === 'boolean' ? task.active : true,
  completed: Boolean(task.completed),
  text: typeof task.text === 'string' ? task.text : '',
  createdAt: typeof task.createdAt === 'number' ? task.createdAt : Date.now()
});

export const loadTasks = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const migrated = parsed.map(normalizeTask).filter((task) => task.text.trim());
    if (JSON.stringify(parsed) !== JSON.stringify(migrated)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    }
    return migrated;
  } catch (error) {
    console.warn('Failed to load tasks from storage', error);
    return [];
  }
};

export const saveTasks = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn('Failed to save tasks to storage', error);
  }
};