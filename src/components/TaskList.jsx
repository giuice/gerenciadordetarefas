import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, onToggleComplete, onToggleActive, onEdit, onDelete }) {
  return (
    <ul className="flex flex-col gap-3" role="list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onToggleActive={onToggleActive}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}