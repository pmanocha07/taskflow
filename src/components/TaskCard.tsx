import { useState } from "react";
import type { FormEvent } from "react";

interface TaskCardProps {
  title: string;
  done?: boolean;
  onToggle: () => void;
  onDelete: () => void;
  onEdit: (title: string) => void;
}

export function TaskCard({ title, done = false, onToggle, onDelete, onEdit }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const startEditing = () => {
    setDraft(title);
    setEditing(true);
  };

  const save = (e: FormEvent) => {
    e.preventDefault();
    if (draft.trim()) onEdit(draft.trim());
    setEditing(false);
  };

  if (editing) {
    return (
      <li className="card">
        <form className="edit-form" onSubmit={save}>
          <input
            aria-label="Edit task title"
            autoFocus
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => e.key === "Escape" && setEditing(false)}
          />
          <button type="submit">Save</button>
          <button type="button" onClick={() => setEditing(false)}>Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li className={done ? "card done" : "card"}>
      <label>
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span>{title}</span>
      </label>
      <button type="button" aria-label={`Edit ${title}`} onClick={startEditing}>Edit</button>
      <button type="button" aria-label={`Delete ${title}`} onClick={onDelete}>Delete</button>
    </li>
  );
}
