import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { listEmployees, deleteEmployee, DEPARTMENTS } from '../api.js';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Icon from '../components/Icon.jsx';

const LIMIT = 8;

export default function EmployeeList({ notify }) {
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [sort, setSort] = useState('name:asc');
  const [page, setPage] = useState(1);

  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // debounce the search box
  useEffect(() => {
    const t = setTimeout(() => { setSearch(searchInput.trim()); setPage(1); }, 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [sortBy, order] = sort.split(':');
      const res = await listEmployees({ search, department, sortBy, order, page, limit: LIMIT });
      setRows(res.data);
      setTotal(res.total);
      setTotalPages(res.totalPages);
      if (page > res.totalPages) setPage(res.totalPages);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search, department, sort, page]);

  useEffect(() => { load(); }, [load]);

  async function confirmDelete() {
    setDeleting(true);
    try {
      await deleteEmployee(toDelete.id);
      notify('Employee deleted.');
      setToDelete(null);
      await load();
    } catch (e) {
      notify(e.message, 'error');
    } finally {
      setDeleting(false);
    }
  }

  const filtered = search || department;
  const from = total === 0 ? 0 : (page - 1) * LIMIT + 1;
  const to = Math.min(page * LIMIT, total);

  return (
    <>
      <header className="page-head">
        <div>
          <h1>Employees</h1>
          <p className="muted">Manage your employee information</p>
        </div>
        <Link to="/employees/new" className="btn btn-primary">Add employee</Link>
      </header>

      <section className="card">
        <div className="toolbar">
          <div className="search">
            <Icon name="search" size={16} />
            <input
              type="search"
              placeholder="Search by name"
              aria-label="Search employees by name"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
          </div>
          <select aria-label="Filter by department" value={department} onChange={(e) => { setDepartment(e.target.value); setPage(1); }}>
            <option value="">All departments</option>
            {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select aria-label="Sort employees" value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }}>
            <option value="name:asc">Name (A to Z)</option>
            <option value="name:desc">Name (Z to A)</option>
            <option value="joining_date:desc">Joining date (newest)</option>
            <option value="joining_date:asc">Joining date (oldest)</option>
          </select>
        </div>

        {error && <div className="alert"><Icon name="alert" size={16} /> {error} <button className="link-btn" onClick={load}>Try again</button></div>}

        {!error && loading && rows.length === 0 && <div className="skeletons" aria-busy="true" aria-label="Loading employees">{[0, 1, 2, 3, 4].map((i) => <div key={i} className="skeleton" />)}</div>}

        {!error && !loading && rows.length === 0 && (
          <div className="state">
            <strong>{filtered ? 'No employees match your search.' : 'No employees yet.'}</strong>
            <p className="muted">{filtered ? 'Try a different name or department.' : 'Add your first employee to get started.'}</p>
            {!filtered && <Link to="/employees/new" className="btn btn-primary">Add employee</Link>}
          </div>
        )}

        {!error && rows.length > 0 && (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>#</th><th>Name</th><th>Email</th><th>Phone</th><th>Department</th><th>Position</th><th>Joined</th><th className="actions-col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((e, i) => (
                    <tr key={e.id}>
                      <td data-label="No.">{(page - 1) * LIMIT + i + 1}</td>
                      <td className="strong" data-label="Name">{e.name}</td>
                      <td data-label="Email">{e.email}</td>
                      <td data-label="Phone">{e.phone}</td>
                      <td data-label="Department">{e.department}</td>
                      <td data-label="Position">{e.position}</td>
                      <td data-label="Joined">{e.joining_date}</td>
                      <td className="actions-col" data-label="Actions">
                        <Link to={`/employees/${e.id}/edit`} className="btn btn-sm btn-edit">Edit</Link>
                        <button className="btn btn-sm btn-danger" onClick={() => setToDelete(e)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pager">
              <span className="muted">Showing {from} to {to} of {total} employees</span>
              <div>
                <button className="btn btn-sm btn-ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
                <span className="page-no">Page {page} of {totalPages}</span>
                <button className="btn btn-sm btn-ghost" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
              </div>
            </div>
          </>
        )}
      </section>

      {toDelete && (
        <ConfirmModal employee={toDelete} busy={deleting} onCancel={() => !deleting && setToDelete(null)} onConfirm={confirmDelete} />
      )}
    </>
  );
}
