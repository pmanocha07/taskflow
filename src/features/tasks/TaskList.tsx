import { TaskCard } from "../../components/TaskCard";
import type { Task } from "../../types/task";

interface TaskListProps {
  tasks: Task[];
  emptyMessage: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

export function TaskList({ tasks, emptyMessage, onToggle, onDelete, onEdit }: TaskListProps) {
  if (tasks.length === 0) return <p className="empty">{emptyMessage}</p>;

  return (
    <ul className="list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          title={task.title}
          done={task.done}
          onToggle={() => onToggle(task.id)}
          onDelete={() => onDelete(task.id)}
          onEdit={title => onEdit(task.id, title)}
        />
      ))}
    </ul>
  );
}
