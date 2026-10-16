import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createEmployee, getEmployee, updateEmployee, DEPARTMENTS } from '../api.js';

const EMPTY = { name: '', email: '', phone: '', department: '', position: '', joining_date: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-()]{7,20}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Employee name is required.';
  if (!v.email.trim()) e.email = 'Email address is required.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
  if (!v.phone.trim()) e.phone = 'Phone number is required.';
  else if (!PHONE_RE.test(v.phone.trim())) e.phone = 'Enter a valid phone number (7-20 digits).';
  if (!v.department) e.department = 'Select a department.';
  if (!v.position.trim()) e.position = 'Job position is required.';
  if (!v.joining_date) e.joining_date = 'Joining date is required.';
  return e;
}

function Field({ field, label, error, children }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={field}>{label} <span className="req">*</span></label>
      {children}
      {error && <p className="error-text" id={`${field}-err`}>{error}</p>}
    </div>
  );
}

export default function EmployeeForm({ notify }) {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    getEmployee(id)
      .then((e) => setValues({
        name: e.name, email: e.email, phone: e.phone, department: e.department,
        position: e.position, joining_date: (e.joining_date || '').slice(0, 10),
      }))
      .catch((e) => setLoadError(e.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const change = (field) => (ev) => {
    setValues((v) => ({ ...v, [field]: ev.target.value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
  };

  async function submit(ev) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      const payload = { ...values, name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), position: values.position.trim() };
      if (isEdit) await updateEmployee(id, payload);
      else await createEmployee(payload);
      notify(isEdit ? 'Employee updated.' : 'Employee added.');
      navigate('/employees');
    } catch (e) {
      if (e.errors && Object.keys(e.errors).length) setErrors(e.errors);
      else notify(e.message, 'error');
    } finally {
      setSaving(false);
    }
  }

  const aria = (f) => ({ id: f, 'aria-invalid': Boolean(errors[f]), 'aria-describedby': errors[f] ? `${f}-err` : undefined });

  if (loading) return <p className="state">Loading employee…</p>;
  if (loadError) {
    return (
      <div className="card state">
        <strong>{loadError}</strong>
        <Link to="/employees" className="btn btn-primary">Back to employees</Link>
      </div>
    );
  }

  return (
    <>
      <header className="page-head">
        <div>
          <h1>{isEdit ? 'Edit employee' : 'Add employee'}</h1>
          <p className="muted"><Link to="/employees">Employees</Link> / {isEdit ? 'Edit employee' : 'Add employee'}</p>
        </div>
      </header>

      <form className="card form" onSubmit={submit} noValidate>
        <h2>Employee information</h2>
        <div className="grid">
          <Field field="name" label="Employee name" error={errors.name}>
            <input {...aria('name')} type="text" placeholder="Enter employee name" value={values.name} onChange={change('name')} />
          </Field>
          <Field field="email" label="Email address" error={errors.email}>
            <input {...aria('email')} type="email" placeholder="Enter email address" value={values.email} onChange={change('email')} />
          </Field>
          <Field field="phone" label="Phone number" error={errors.phone}>
            <input {...aria('phone')} type="text" placeholder="Enter phone number" value={values.phone} onChange={change('phone')} />
          </Field>
          <Field field="department" label="Department" error={errors.department}>
            <select {...aria('department')} value={values.department} onChange={change('department')}>
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </Field>
          <Field field="position" label="Job position" error={errors.position}>
            <input {...aria('position')} type="text" placeholder="Enter job position" value={values.position} onChange={change('position')} />
          </Field>
          <Field field="joining_date" label="Joining date" error={errors.joining_date}>
            <input {...aria('joining_date')} type="date" value={values.joining_date} onChange={change('joining_date')} />
          </Field>
        </div>

        <div className="form-actions">
          <Link to="/employees" className="btn btn-ghost">Cancel</Link>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving…' : isEdit ? 'Update employee' : 'Save employee'}
          </button>
        </div>
      </form>
    </>
  );
}
