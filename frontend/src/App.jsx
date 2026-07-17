import { useMemo, useState } from 'react';
import { agents } from './data/agents.js';
import AgentDashboard from './components/AgentDashboard.jsx';
import './App.css';

function App() {
  const [selectedAgentId, setSelectedAgentId] = useState(agents[0]?.id || null);
  const selectedAgent = useMemo(
    () => agents.find((agent) => agent.id === selectedAgentId) || agents[0],
    [selectedAgentId]
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">AIE Agent Center</div>
        <div className="topbar-right">
          <span className="status-pill">Live</span>
          <span className="user-badge">Admin</span>
        </div>
      </header>

      <main className="layout-grid">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Agents</h2>
            <p>Select a running agent to inspect metrics and dashboards.</p>
          </div>
          <div className="agent-list">
            {agents.map((agent) => (
              <button
                key={agent.id}
                className={agent.id === selectedAgentId ? 'agent-card active' : 'agent-card'}
                onClick={() => setSelectedAgentId(agent.id)}
              >
                <div>
                  <strong>{agent.name}</strong>
                  <span>{agent.role}</span>
                </div>
                <span className={`status-dot ${agent.status.toLowerCase()}`}>{agent.status}</span>
              </button>
            ))}
          </div>
        </aside>

        <section className="main-panel">
          <div className="panel-header">
            <div>
              <h1>Agent Dashboard</h1>
              <p>Review live performance, task flow, and operational health.</p>
            </div>
            <div className="select-wrapper">
              <label htmlFor="agent-select">Current agent</label>
              <select
                id="agent-select"
                value={selectedAgentId}
                onChange={(event) => setSelectedAgentId(event.target.value)}
              >
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <AgentDashboard agent={selectedAgent} />
        </section>
      </main>
    </div>
  );
}

export default App;
