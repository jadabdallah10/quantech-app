import { useEffect, useState } from "react";
import { API_BASE } from "../api";

export default function ClientList() {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/clients`)
      .then((res) => res.json())
      .then((data) => setClients(data))
      .catch((err) => console.error("Error loading clients", err));
  }, []);

  return (
    <div className="list-card">
      <h3>Saved Clients</h3>
      {clients.length === 0 ? (
        <p style={{ textAlign: "center" }}>No clients saved yet.</p>
      ) : (
        <table className="client-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((c, index) => (
              <tr key={c.id}>
                <td>{index + 1}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.age}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
