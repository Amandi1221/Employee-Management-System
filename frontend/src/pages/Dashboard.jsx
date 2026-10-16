import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboard } from '../api.js';

const PALETTE = ['#1f4fa3', '#5b8fdc', '#a7c3ee', '#334155', '#8b98ad', '#2f7d6d'];

function Donut({ items, total }) {
  const R = 60;
  const C = 2 * Math.PI * R;
  let offset = 0;
  return (
    <svg viewBox="0 0 160 160" className="donut" role="img" aria-label="Employees by department">
      <circle cx="80" cy="80" r={R} fill="none" stroke="#eceff3" strokeWidth="22" />
      {items.map((d, i) => {
        const full = (d.count / total) * C;
        const len = items.length > 1 ? Math.max(full - 1.5, 0) : full;
        const el = (
          <circle
            key={d.department}
            cx="80" cy="80" r={R} fill="none"
            stroke={PALETTE[i % PALETTE.length]} strokeWidth="22"
            strokeDasharray={`${len} ${C - len}`} strokeDashoffset={-offset}
            transform="rotate(-90 80 80)"
          />
        );
        offset += full;
        return el;
      })}
      <text x="80" y="79" textAnchor="middle" className="donut-num">{total}</text>
      <text x="80" y="97" textAnchor="middle" className="donut-label">Employees</text>
    </svg>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  function load() {
    setError('');
    getDashboard().then(setData).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  if (error) {
    return (
      <>
        <header className="page-head"><div><h1>Dashboard</h1></div></header>
        <div className="alert">{error} <button className="link-btn" onClick={load}>Try again</button></div>
      </>
    );
  }
  if (!data) {
    return (
      <>
        <header className="page-head"><div><h1>Dashboard</h1></div></header>
        <div className="skeletons" aria-busy="true" aria-label="Loading dashboard">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton" />)}
        </div>
      </>
    );
  }

  const top = data.byDepartment[0];
  const avg = data.departments ? (data.total / data.departments).toFixed(1) : '0';
  const share = data.total ? Math.round((data.thisMonth / data.total) * 100) : 0;

  return (
    <>
      <header className="page-head">
        <div>
          <h1>Dashboard</h1>
          <p className="muted">Overview of your employee information</p>
        </div>
        <Link to="/employees/new" className="btn btn-primary">Add employee</Link>
      </header>

      <div className="stats">
        <div className="card stat">
          <span className="stat-label">Total employees</span>
          <span className="stat-num">{data.total}</span>
          <span className="stat-sub">Across all departments</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Departments</span>
          <span className="stat-num">{data.departments}</span>
          <span className="stat-sub">Avg {avg} employees each</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Joined this month</span>
          <span className="stat-num">{data.thisMonth}</span>
          <span className="stat-sub">{share}% of total employees</span>
        </div>
        <div className="card stat">
          <span className="stat-label">Largest department</span>
          <span className="stat-num stat-num-text">{top ? top.department : '-'}</span>
          <span className="stat-sub">{top ? `${top.count} employees` : 'No employees yet'}</span>
        </div>
      </div>

      {data.total === 0 ? (
        <section className="card state">
          <strong>No employees yet.</strong>
          <p className="muted">Add your first employee to see the dashboard fill up.</p>
          <Link to="/employees/new" className="btn btn-primary">Add employee</Link>
        </section>
      ) : (
        <div className="dash-grid">
          <section className="card">
            <div className="card-head">
              <h2>Employees by department</h2>
              <span className="muted">{data.departments} departments</span>
            </div>
            <div className="dept-panel">
              <Donut items={data.byDepartment} total={data.total} />
              <ul className="legend">
                {data.byDepartment.map((d, i) => (
                  <li key={d.department}>
                    <span className="dot" style={{ background: PALETTE[i % PALETTE.length] }} />
                    <span className="legend-name">{d.department}</span>
                    <span className="legend-count">{d.count}</span>
                    <span className="legend-pct">{Math.round((d.count / data.total) * 100)}%</span>
                    <span className="legend-bar"><span style={{ width: `${(d.count / data.total) * 100}%`, background: PALETTE[i % PALETTE.length] }} /></span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="card">
            <div className="card-head">
              <h2>Recent joiners</h2>
              <Link to="/employees">View all</Link>
            </div>
            <div className="table-wrap">
              <table className="mini">
                <thead>
                  <tr><th>Name</th><th>Position</th><th>Department</th><th>Joined</th></tr>
                </thead>
                <tbody>
                  {data.recent.map((e) => (
                    <tr key={e.id}>
                      <td className="strong" data-label="Name">{e.name}</td>
                      <td data-label="Position">{e.position}</td>
                      <td data-label="Department">{e.department}</td>
                      <td data-label="Joined">{e.joining_date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
