import { useState } from "react";
import { API_BASE } from "../api";

export default function ClientForm() {
  const [form, setForm] = useState({ name: "", email: "", age: "" });
  const [status, setStatus] = useState(null);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${API_BASE}/api/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          age: Number(form.age),
        }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`${res.status} ${res.statusText} – ${text}`);
      }

      const saved = await res.json();
      setStatus(`✅ Client saved (ID: ${saved.id})`);
      setForm({ name: "", email: "", age: "" });
    } catch (err) {
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="page">
      <div className="form-card">
        <h2>Register New Client</h2>
        <form onSubmit={onSubmit} className="form">
          <div className="input-group">
            <label>Name</label>
            <input
              name="name"
              value={form.name}
              onChange={onChange}
              placeholder="e.g. Hadi"
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={onChange}
              placeholder="e.g. jad@example.com"
              required
            />
          </div>

          <div className="input-group">
            <label>Age</label>
            <input
              name="age"
              type="number"
              min="0"
              value={form.age}
              onChange={onChange}
              placeholder="e.g. 22"
              required
            />
          </div>

          <button type="submit">Save</button>
        </form>
        {status && <p className="status">{status}</p>}
      </div>
    </div>
  );
}
