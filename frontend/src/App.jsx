import { useEffect, useState } from "react";

const emptyForm = { name: "", email: "", department: "" };

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadEmployees() {
    try {
      setError("");
      const response = await fetch("/api/employees");
      if (!response.ok) throw new Error("Could not load employees");
      setEmployees(await response.json());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEmployees();
  }, []);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function addEmployee(event) {
    event.preventDefault();
    try {
      setError("");
      const response = await fetch("/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to add employee");
      setForm(emptyForm);
      await loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteEmployee(id) {
    try {
      setError("");
      const response = await fetch(`/api/employees/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Unable to delete employee");
      await loadEmployees();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header>
        <p className="eyebrow">DEVELOPER HANDOVER PROJECT</p>
        <h1>Employee Management</h1>
        <p className="subtitle">A three-tier application: React, Node.js and PostgreSQL.</p>
      </header>

      <section className="panel">
        <h2>Add an employee</h2>
        <form onSubmit={addEmployee} className="employee-form">
          <input name="name" value={form.name} onChange={updateField}
            placeholder="Full name" aria-label="Full name" required />
          <input name="email" type="email" value={form.email} onChange={updateField}
            placeholder="Email address" aria-label="Email address" required />
          <input name="department" value={form.department} onChange={updateField}
            placeholder="Department" aria-label="Department" required />
          <button type="submit">Add employee</button>
        </form>
        {error && <p className="error" role="alert">{error}</p>}
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2>Employees</h2>
          <span className="count">{employees.length} total</span>
        </div>
        {loading ? <p>Loading employees...</p> : employees.length === 0 ? (
          <p className="empty">No employees yet. Add the first employee above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Department</th><th>Action</th></tr></thead>
              <tbody>
                {employees.map(employee => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{employee.department}</td>
                    <td><button className="delete" onClick={() => deleteEmployee(employee.id)}>Delete</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Employee Management App · Version 1.0.0</footer>
    </main>
  );
}
