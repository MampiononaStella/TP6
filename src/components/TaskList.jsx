import TaskItem from "./TaskItem.jsx";

function TaskList({ tasks, onToggle, onDelete, onEdit}) {
  if (tasks.length === 0) {
    return <p className="empty">Aucune tâche à afficher. Profitez-en !</p>;
  }

  return (
    <>
      <p>Nombre de tâches dans la liste : {tasks.length}</p>
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </ul>
    </>
  );
}

export default TaskList;
