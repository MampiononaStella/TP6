import { useState } from "react";
import Compteur from "./components/Compteur.jsx";
import Header from "./components/Header.jsx";
import Card from "./components/Card.jsx";
import FilterBar from "./components/FilterBar.jsx";
import TaskList from "./components/TaskList.jsx";
import Footer from "./components/Footer.jsx";
import Button from "./components/Button.jsx";
import TaskForm from "./components/TaskForm.jsx";

const INITIAL_TASKS = [
  { id: "1", title: "Réviser le cours d’IHM", priority: "haute", done: false },
  { id: "2", title: "Coder le TP React", priority: "normale", done: false },
  { id: "3", title: "Rendre le rapport", priority: "basse", done: true },
];

const PRIORITY_ORDER = { haute: 1, normale: 2, basse: 3 };

function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("none"); // "none" | "priority" | "alpha"
  const [theme, setTheme] = useState("light");

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }
  function addTask(title, priority, dueDate = "") {
    const newTask = { id: crypto.randomUUID(), title, priority, dueDate, done: false };
    setTasks((prev) => [newTask, ...prev]);
  }

  function editTask(id, newTitle) {
    setTasks((prev) =>
    prev.map((t) => (t.id === id ? { ...t, title: newTitle } : t))
  );
  }



  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  function toggleTheme() {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  // Données dérivées
  const counts = {
    all: tasks.length,
    active: tasks.filter((t) => !t.done).length,
    done: tasks.filter((t) => t.done).length,
  };

  const visibleTasks = tasks.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true
  );

  // Tri sur une copie du tableau visibleTasks
  const sortedTasks = [...visibleTasks].sort((a, b) => {
    if (sortBy === "priority") {
      return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    }
    if (sortBy === "alpha") {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  return (
    <main className={theme === "dark" ? "app dark" : "app"}>
      <Header title="TaskFlow" subtitle="Organisez vos journées" />

      <div style={{ marginBottom: "1rem" }}>
        <button className="btn" onClick={toggleTheme}>
          {theme === "light" ? "Passer en mode sombre" : "Passer en mode clair"}
        </button>
      </div>

      <Compteur />
      <TaskForm onAdd={addTask} /> 

      <Card title="Mes tâches">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <FilterBar current={filter} onChange={setFilter} counts={counts} />

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Trier les tâches">
            <option value="none">Tri par défaut</option>
            <option value="priority">Priorité (haute d’abord)</option>
            <option value="alpha">Ordre alphabétique</option>
          </select>
        </div>

        <TaskList
          tasks={sortedTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </Card>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <Button variant="primary" onClick={() => alert("Principal")}>
          Principal
        </Button>
        <Button variant="secondary" onClick={() => alert("Secondaire")}>
          Secondaire
        </Button>
        <Button variant="danger" onClick={() => alert("Danger")}>
          Supprimer
        </Button>
      </div>

      <Footer
        remaining={counts.active}
        doneCount={counts.done}
        onClearDone={clearDone}
      />
    </main>
  );
}

export default App;
