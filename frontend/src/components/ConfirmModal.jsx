import { useEffect } from 'react';
import Icon from './Icon.jsx';

export default function ConfirmModal({ employee, busy, onCancel, onConfirm }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="del-title" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon"><Icon name="alert" size={22} /></div>
        <h2 id="del-title">Delete employee</h2>
        <p>Are you sure you want to delete this employee?</p>
        <p className="modal-name">{employee.name}</p>
        <p className="muted">This action cannot be undone.</p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel} disabled={busy}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm} disabled={busy} autoFocus>
            {busy ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
