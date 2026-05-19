const filters = ["All", "Pending", "In Progress", "Completed"];

function TaskFilter({ value, onChange }) {
  return (
    <div className="filter-group">
      {filters.map((filter) => (
        <button
          key={filter}
          type="button"
          className={filter === value ? "chip active" : "chip"}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default TaskFilter;
