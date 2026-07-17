import '../AgentDashboard.css';

function AgentDashboardNew({ agent }) {
  return (
    <div className="dashboard-shell">
      <div className="summary-row">
        <div className="summary-card">
          <h3>Agent Overview</h3>
          <p>{agent.summary}</p>
          <div className="metrics-grid">
            <div>
              <span>Score</span>
              <strong>{agent.score}%</strong>
            </div>
            <div>
              <span>Completed</span>
              <strong>{agent.tasksCompleted}</strong>
            </div>
            <div>
              <span>Active</span>
              <strong>{agent.activeTasks}</strong>
            </div>
            <div>
              <span>Throughput</span>
              <strong>{agent.throughput}</strong>
            </div>
          </div>
        </div>

        <div className="status-card">
          <h3>Live Status</h3>
          <div className="status-summary">
            <div>
              <span>Mode</span>
              <strong>{agent.mode}</strong>
            </div>
            <div>
              <span>Last action</span>
              <strong>{agent.lastAction}</strong>
            </div>
            <div>
              <span>Queue depth</span>
              <strong>{agent.queueDepth}</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="panel-card">
          <div className="panel-title">
            <h3>Realtime KPIs</h3>
          </div>
          <div className="kpi-grid">
            {agent.kpis.map((kpi) => (
              <div key={kpi.label} className="kpi-item">
                <span>{kpi.label}</span>
                <strong>{kpi.value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="panel-card panel-tasks">
          <div className="panel-title">
            <h3>Recent tasks</h3>
          </div>
          <ul>
            {agent.recentTasks.map((task) => (
              <li key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                </div>
                <span className={`task-tag ${task.status.toLowerCase().replace(/ /g, '-')}`}>{task.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="panel-card panel-insights">
          <div className="panel-title">
            <h3>Operational insights</h3>
          </div>
          <div className="insights-list">
            {agent.insights.map((insight) => (
              <div key={insight.title} className="insight-item">
                <strong>{insight.title}</strong>
                <p>{insight.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default AgentDashboardNew;
