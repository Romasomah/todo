import Zadacha from './zadacha';

function Spisok({ tasks, onStatusChange, onDelete }) {
  return (
    <div className="task-list">
      {tasks.length === 0 && <p>Нет задач</p>}
      {tasks.map(task => (
        <Zadacha
          key={task.id}
          task={task}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default Spisok;