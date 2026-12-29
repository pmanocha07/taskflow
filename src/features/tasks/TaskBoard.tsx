import { useEffect } from "react";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types/task";
import { AddTaskForm } from "./AddTaskForm";
import { TaskList } from "./TaskList";

const FILTERS: { value: Filter; label: string; emptyMessage: string }[] = [
  { value: "all", label: "All", emptyMessage: "No tasks yet. Add your first one above." },
  { value: "active", label: "Active", emptyMessage: "Nothing left to do." },
  { value: "done", label: "Done", emptyMessage: "No finished tasks yet." },
];

export function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter] = useLocalStorage<Filter>("filter", "all");

  // Derived values: computed during render, so no extra state or effect
  const openCount = tasks.filter(t => !t.done).length;
  const openLabel = `${openCount} open ${openCount === 1 ? "task" : "tasks"}`;
  const visibleTasks = tasks.filter(t =>
    filter === "all" ? true : filter === "done" ? t.done : !t.done
  );
  const emptyMessage = FILTERS.find(f => f.value === filter)?.emptyMessage ?? "";

  useEffect(() => {
    document.title = `${openLabel} | TaskFlow`;
  }, [openLabel]);

  const addTask = (title: string) =>
    setTasks(prev => [...prev, { id: crypto.randomUUID(), title, done: false }]);

  const toggleTask = (id: string) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, done: !t.done } : t)));

  const deleteTask = (id: string) =>
    setTasks(prev => prev.filter(t => t.id !== id));

  const editTask = (id: string, title: string) =>
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, title } : t)));

  return (
    <main>
      <AddTaskForm onAdd={addTask} />
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Filter tasks">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="count">{openLabel}</p>
      </div>
      <TaskList
        tasks={visibleTasks}
        emptyMessage={emptyMessage}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </main>
  );
}
