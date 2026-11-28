import { useState } from "react";
import PriorityBadge from "./PriorityBadge.jsx";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const { id, title, priority = "normale", done = false, dueDate } = task;
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(title);

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      const clean = draft.trim();
      if (clean.length >= 3) {
        onEdit(id, clean);
        setIsEditing(false);
      }
    } else if (e.key === "Escape") {
      setDraft(title);
      setIsEditing(false);
    }
  }

  return (
    <li className={done ? "task done" : "task"}>
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(id)}
        aria-label={`Marquer « ${title} » comme terminée`}
      />

      {isEditing ? (
        <input
          className="task-title"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={() => {
            setDraft(title);
            setIsEditing(true);
          }}
          title="Double-cliquez pour modifier"
        >
          {title}
        </span>
      )}

      {dueDate && (
        <small style={{ color: "var(--muted)" }}>
          {new Date(dueDate).toLocaleDateString("fr-FR")}
        </small>
      )}

      <PriorityBadge level={priority} />
      <button
        className="btn-icon"
        onClick={() => onDelete(id)}
        aria-label={`Supprimer « ${title} »`}
        title="Supprimer"
      >
        ×
      </button>
    </li>
  );
}

export default TaskItem;
