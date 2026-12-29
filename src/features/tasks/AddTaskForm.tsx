import { useState } from "react";
import type { FormEvent } from "react";

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim()) onAdd(title.trim());
    setTitle("");
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        aria-label="New task title"
        placeholder="What needs doing?"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button type="submit">Add task</button>
    </form>
  );
}
