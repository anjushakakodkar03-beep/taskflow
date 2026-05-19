import TaskFlowLogo from "./TaskFlowLogo";

function Layout({ title, subtitle, actions, children }) {
  return (
    <main className="page-shell">
      <section className="dashboard-card">
        <div className="section-head">
          <div>
            <TaskFlowLogo compact />
            <h1>{title}</h1>
            {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
          </div>
          {actions ? <div className="section-actions">{actions}</div> : null}
        </div>
        {children}
      </section>
    </main>
  );
}

export default Layout;
