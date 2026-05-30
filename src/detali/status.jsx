function Status({ currentFilter, onFilterChange }) {
  return (
    <div className="filter">
      <label>Фильтр по статусу:</label>
      <select value={currentFilter} onChange={(e) => onFilterChange(e.target.value)}>
        <option value="all">Все</option>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
    </div>
  );
}

export default Status;