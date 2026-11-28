import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("normale");
  const [dueDate, setDueDate] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const clean = title.trim();
    if (clean.length < 3) {
      setError("Le titre doit contenir au moins 3 caractères.");
      return;
    }
    onAdd(clean, priority, dueDate);
    setTitle("");
    setPriority("normale");
    setDueDate("");
    setError("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="task-title" className="sr-only">
        Titre de la tâche
      </label>
      <input
        id="task-title"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError(""); // 3. Efface l'erreur dès la reprise de frappe
        }}
        placeholder="Nouvelle tâche..."
        maxLength={80}
        aria-invalid={error !== ""}
        aria-describedby={error ? "task-error" : undefined}
      />

      <label htmlFor="task-priority" className="sr-only">
        Priorité
      </label>
      <select
        id="task-priority"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option value="basse">Basse</option>
        <option value="normale">Normale</option>
        <option value="haute">Haute</option>
      </select>

      {/* 4. Champ facultatif échéance */}
      <label htmlFor="task-date" className="sr-only">
        Échéance
      </label>
      <input
        id="task-date"
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      {/* 2. Bouton désactivé tant que le titre est vide */}
      <button
        type="submit"
        className="btn btn-primary"
        disabled={title.trim().length === 0}
      >
        Ajouter
      </button>

      {/* 1. Compteur de caractères */}
      <small
        style={{
          width: "100%",
          color: title.length > 70 ? "orange" : "var(--muted)",
        }}
      >
        {title.length} / 80 caractères
      </small>

      {error && (
        <p id="task-error" className="error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TaskForm;
