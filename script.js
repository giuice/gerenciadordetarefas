/**
 * Simple Task Manager Application
 * A lightweight browser-based task manager with local storage persistence
 */

// ============================================================================
// DATA STRUCTURE & STATE MANAGEMENT
// ============================================================================

/**
 * Task object structure:
 * {
 *   id: string (UUID or timestamp-based),
 *   text: string (task description),
 *   completed: boolean (completion status),
 *   active: boolean (task is active/paused),
 *   createdAt: number (timestamp)
 * }
 */

class TaskManager {
    constructor() {
        // In-memory task storage
        this.tasks = [];
        // Current filter state: 'all', 'active', 'completed', 'paused'
        this.currentFilter = 'all';
        // Current search query
        this.currentSearch = '';
        // DOM element references
        this.elements = this.cacheElements();
        // Initialize app
        this.init();
    }

    /**
     * Cache DOM element references for performance
     */
    cacheElements() {
        return {
            taskInput: document.getElementById('task-input'),
            searchInput: document.getElementById('search-input'),
            taskList: document.getElementById('task-list'),
            emptyState: document.getElementById('empty-state'),
            addTaskForm: document.getElementById('add-task-form'),
            filterButtons: document.querySelectorAll('[data-filter]'),
            totalTasksCount: document.getElementById('total-tasks'),
            completedTasksCount: document.getElementById('completed-tasks'),
            activeTasksCount: document.getElementById('active-tasks'),
            pausedTasksCount: document.getElementById('paused-tasks'),
        };
    }

    /**
     * Initialize the application
     */
    init() {
        // Load tasks from localStorage
        this.loadTasksFromStorage();
        // Attach event listeners
        this.attachEventListeners();
        // Initial render
        this.render();
    }

    /**
     * Attach event listeners to interactive elements
     */
    attachEventListeners() {
        // Add task form submission
        this.elements.addTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Search input (real-time filtering)
        this.elements.searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.render();
        });

        // Filter buttons
        this.elements.filterButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Event delegation for task list items (checkbox, buttons)
        this.elements.taskList.addEventListener('change', (e) => {
            if (e.target.classList.contains('task-checkbox')) {
                const taskId = e.target.id.replace('checkbox-', '');
                this.toggleTaskCompletion(taskId);
            }
        });

        // Event delegation for task action buttons
        this.elements.taskList.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-pause')) {
                const taskId = e.target.dataset.taskId;
                this.toggleTaskActive(taskId);
            } else if (e.target.classList.contains('btn-edit')) {
                const taskId = e.target.dataset.taskId;
                this.startEditMode(taskId);
            } else if (e.target.classList.contains('btn-delete')) {
                const taskId = e.target.dataset.taskId;
                this.deleteTask(taskId);
            }
        });

        // Double-click to edit on task text
        this.elements.taskList.addEventListener('dblclick', (e) => {
            if (e.target.classList.contains('task-text')) {
                const taskId = e.target.dataset.taskId;
                this.startEditMode(taskId);
            }
        });
    }

    /**
     * Generate a unique ID for a task
     * Using timestamp + random string for simplicity
     */
    generateId() {
        return `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Add a new task
     */
    addTask() {
        const text = this.elements.taskInput.value.trim();

        // Validation: don't add empty tasks
        if (!text) {
            alert('Please enter a task description');
            return;
        }

        // Create task object
        const task = {
            id: this.generateId(),
            text: text,
            completed: false,
            active: true,
            createdAt: Date.now(),
        };

        // Add to tasks array
        this.tasks.push(task);

        // Save to localStorage
        this.saveTasksToStorage();

        // Clear input field
        this.elements.taskInput.value = '';
        this.elements.taskInput.focus();

        // Re-render UI
        this.render();
    }

    /**
     * Delete a task by ID
     */
    deleteTask(taskId) {
        // Optional confirmation to prevent accidental deletion
        if (!confirm('Are you sure you want to delete this task?')) {
            return;
        }

        // Remove task from array
        this.tasks = this.tasks.filter((task) => task.id !== taskId);

        // Save to localStorage
        this.saveTasksToStorage();

        // Re-render UI
        this.render();
    }

    /**
     * Toggle task completion status
     */
    toggleTaskCompletion(taskId) {
        const task = this.tasks.find((t) => t.id === taskId);

        if (task) {
            task.completed = !task.completed;
            this.saveTasksToStorage();
            this.render();
        }
    }

    /**
     * Toggle task active status (pause/unpause)
     */
    toggleTaskActive(taskId) {
        const task = this.tasks.find((t) => t.id === taskId);

        if (task) {
            task.active = !task.active;
            this.saveTasksToStorage();
            this.render();
        }
    }

    /**
     * Edit a task's text
     */
    editTask(taskId, newText) {
        const text = newText.trim();

        // Validation: don't allow empty tasks
        if (!text) {
            alert('Task description cannot be empty');
            return;
        }

        const task = this.tasks.find((t) => t.id === taskId);

        if (task) {
            task.text = text;
            this.saveTasksToStorage();
            this.render();
        }
    }

    /**
     * Set the current filter
     */
    setFilter(filter) {
        this.currentFilter = filter;

        // Update button UI
        this.elements.filterButtons.forEach((btn) => {
            const isActive = btn.dataset.filter === filter;
            btn.classList.toggle('btn-filter--active', isActive);
            btn.setAttribute('aria-pressed', isActive);
        });

        // Re-render with new filter
        this.render();
    }

    /**
     * Get filtered tasks based on current filter and search
     */
    getFilteredTasks() {
        let filtered = this.tasks;

        // Apply filter (all, active, completed, paused)
        if (this.currentFilter === 'active') {
            filtered = filtered.filter((task) => !task.completed && task.active);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter((task) => task.completed);
        } else if (this.currentFilter === 'paused') {
            filtered = filtered.filter((task) => !task.completed && !task.active);
        }

        // Apply search filter (case-insensitive)
        if (this.currentSearch) {
            filtered = filtered.filter((task) =>
                task.text.toLowerCase().includes(this.currentSearch)
            );
        }

        return filtered;
    }

    /**
     * Render the entire UI
     */
    render() {
        const filteredTasks = this.getFilteredTasks();

        // Render task list or empty state
        if (filteredTasks.length === 0) {
            this.elements.taskList.innerHTML = '';
            this.elements.emptyState.style.display = 'block';
        } else {
            this.elements.emptyState.style.display = 'none';
            this.elements.taskList.innerHTML = filteredTasks
                .map((task) => this.renderTaskItem(task))
                .join('');
        }

        // Update statistics
        this.updateStats();
    }

    /**
     * Render individual task item HTML
     */
    renderTaskItem(task) {
        const completedClass = task.completed ? 'task-item--completed' : '';
        const pausedClass = !task.active ? 'task-item--paused' : '';
        const pauseButtonText = task.active ? '⏸️' : '▶️';
        const pauseButtonLabel = task.active ? 'Pause task' : 'Resume task';
        return `
            <li class="task-item ${completedClass} ${pausedClass}" data-task-id="${task.id}">
                <div class="task-item__checkbox">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        id="checkbox-${task.id}"
                        ${task.completed ? 'checked' : ''}
                        aria-label="Mark task as ${task.completed ? 'incomplete' : 'complete'}"
                    >
                    <label for="checkbox-${task.id}" class="checkbox-label"></label>
                </div>
                <div class="task-item__content">
                    <span class="task-text" data-task-id="${task.id}">${this.escapeHtml(task.text)}</span>
                </div>
                <div class="task-item__actions">
                    <button 
                        class="btn btn-pause" 
                        data-task-id="${task.id}"
                        aria-label="${pauseButtonLabel}: ${this.escapeHtml(task.text)}"
                        title="${pauseButtonLabel}"
                        ${task.completed ? 'disabled' : ''}
                    >
                        ${pauseButtonText}
                    </button>
                    <button 
                        class="btn btn-edit" 
                        data-task-id="${task.id}"
                        aria-label="Edit task: ${this.escapeHtml(task.text)}"
                        title="Edit task"
                    >
                        ✏️
                    </button>
                    <button 
                        class="btn btn-delete" 
                        data-task-id="${task.id}"
                        aria-label="Delete task: ${this.escapeHtml(task.text)}"
                        title="Delete task"
                    >
                        🗑️
                    </button>
                </div>
            </li>
        `;
    }

    /**
     * Start edit mode for a task (inline editing)
     */
    startEditMode(taskId) {
        const task = this.tasks.find((t) => t.id === taskId);
        if (!task) return;

        const taskItem = document.querySelector(`[data-task-id="${taskId}"]`);
        const taskText = taskItem.querySelector('.task-text');

        // Replace text with input field
        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'task-edit-input';
        input.value = task.text;
        input.setAttribute('aria-label', 'Edit task description');

        taskText.replaceWith(input);
        input.focus();
        input.select();

        // Save on blur
        input.addEventListener('blur', () => {
            this.editTask(taskId, input.value);
        });

        // Save on Enter, cancel on Escape
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                this.editTask(taskId, input.value);
            } else if (e.key === 'Escape') {
                this.render();
            }
        });
    }

    /**
     * Update task statistics display
     */
    updateStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter((t) => t.completed).length;
        const pausedTasks = this.tasks.filter((t) => !t.active && !t.completed).length;
        const activeTasks = totalTasks - completedTasks - pausedTasks;

        this.elements.totalTasksCount.textContent = totalTasks;
        this.elements.completedTasksCount.textContent = completedTasks;
        this.elements.activeTasksCount.textContent = activeTasks;
        this.elements.pausedTasksCount.textContent = pausedTasks;
    }

    /**
     * Escape HTML special characters to prevent XSS
     */
    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
        };
        return text.replace(/[&<>"']/g, (m) => map[m]);
    }

    // ========================================================================
    // LOCAL STORAGE PERSISTENCE
    // ========================================================================

    /**
     * Save tasks to localStorage
     */
    saveTasksToStorage() {
        try {
            const serialized = JSON.stringify(this.tasks);
            localStorage.setItem('taskManagerTasks', serialized);
        } catch (error) {
            console.error('Failed to save tasks to localStorage:', error);
            alert('Failed to save tasks. Your browser may not support local storage.');
        }
    }

    /**
     * Load tasks from localStorage
     */
    loadTasksFromStorage() {
        try {
            const stored = localStorage.getItem('taskManagerTasks');
            if (stored) {
                this.tasks = JSON.parse(stored);
                // Ensure backward compatibility: add 'active' property to old tasks
                this.tasks = this.tasks.map((task) => ({
                    ...task,
                    active: task.active !== undefined ? task.active : true,
                }));
            } else {
                this.tasks = [];
            }
        } catch (error) {
            console.error('Failed to load tasks from localStorage:', error);
            this.tasks = [];
        }
    }
}

// ============================================================================
// APP INITIALIZATION
// ============================================================================

/**
 * Initialize the Task Manager when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});
