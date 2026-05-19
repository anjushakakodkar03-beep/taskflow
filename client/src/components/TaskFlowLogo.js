function TaskFlowLogo({ light = false, compact = false }) {
  const className = [
    "taskflow-logo",
    light ? "light" : "",
    compact ? "compact" : ""
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={className}>
      <div className="taskflow-logo-mark" aria-hidden="true">
        <span className="taskflow-logo-leaf" />
        <span className="taskflow-logo-stem" />
      </div>
      <div className="taskflow-logo-text">
        <strong>TaskFlow</strong>
        {!compact ? <span>Plan clearly. Move steadily.</span> : null}
      </div>
    </div>
  );
}

export default TaskFlowLogo;
