function Zadacha({ task, onStatusChange, onDelete }) {
  const today = new Date().toISOString().slice(0, 10);
  const isOverdue = task.deadline < today && task.status !== 'done';

  return (
    <div className={`task-item ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-info">
        <h3>{task.title}</h3>
        <p>Дедлайн: {task.deadline}</p>
        {isOverdue && <span className="warning">Просрочено!</span>}
      </div>
      <div className="task-actions">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}

export default Zadacha;