import { useState, useCallback, useEffect } from 'react';
import { Routes, Route, NavLink, Navigate, useLocation } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList.jsx';
import EmployeeForm from './pages/EmployeeForm.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Toast from './components/Toast.jsx';
import Icon from './components/Icon.jsx';

export default function App() {
  const [toast, setToast] = useState(null);
  const location = useLocation();
  const section = location.pathname.startsWith('/dashboard') ? 'Dashboard' : 'Employees';
  const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  useEffect(() => { document.title = `${section} | Employee Management`; }, [section]);
  const notify = useCallback((message, type = 'success') => setToast({ message, type, key: Date.now() }), []);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-name">Employee Management</span>
        </div>
        <nav>
          <NavLink to="/employees" className={() => (location.pathname.startsWith('/employees') ? 'nav-link active' : 'nav-link')}>
            <Icon name="users" /> Employees
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            <Icon name="dashboard" /> Dashboard
          </NavLink>
        </nav>
      </aside>

      <div className="main">
      <header className="topbar">
        <span>Home / {section}</span>
        <span>{today}</span>
      </header>
      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/employees" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/employees" element={<EmployeeList notify={notify} />} />
          <Route path="/employees/new" element={<EmployeeForm notify={notify} />} />
          <Route path="/employees/:id/edit" element={<EmployeeForm notify={notify} />} />
          <Route path="*" element={<Navigate to="/employees" replace />} />
        </Routes>
      </main>
      </div>

      {toast && <Toast key={toast.key} message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
