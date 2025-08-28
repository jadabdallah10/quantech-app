import { useState, useEffect } from 'react';
import './App.css';

// Encode credentials once and reuse
const username = 'admin';
const password = 'password';
const basicAuth = 'Basic ' + btoa(username + ':' + password);

function App() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const fetchClients = async () => {
    const response = await fetch('http://localhost:8080/api/clients', {
      headers: {
        'Authorization': basicAuth
      }
    });

    if (!response.ok) {
      alert("Failed to fetch clients: " + response.statusText);
      return;
    }

    const data = await response.json();
    setClients(data);
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const validate = () => {
    const newErrors = {};

    if (!/^[a-zA-Z\s]+$/.test(name)) {
      newErrors.name = 'Name must contain only letters (A–Z)';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!/^\d+$/.test(age)) {
      newErrors.age = 'Age must be a number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newClient = { name, email, age };
    const url = editingId
      ? `http://localhost:8080/api/clients/${editingId}`
      : 'http://localhost:8080/api/clients';

    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': basicAuth
      },
      credentials: 'include', // 🔥 required when using allowCredentials(true)
      body: JSON.stringify(newClient),
    });

    if (!response.ok) {
      alert("Failed to save client: " + response.statusText);
      return;
    }

    // Reset form
    setName('');
    setEmail('');
    setAge('');
    setEditingId(null);
    setErrors({});
    fetchClients();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;

    const response = await fetch(`http://localhost:8080/api/clients/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': basicAuth
      }
    });

    if (!response.ok) {
      alert("Failed to delete client: " + response.statusText);
      return;
    }

    fetchClients(); // Refresh list
  };

  const handleEdit = (client) => {
    setName(client.name);
    setEmail(client.email);
    setAge(client.age.toString());
    setEditingId(client.id);
  };

  return (
    <div className="wrapper">
      <div className="container">
        <h1>Register New Client</h1>
        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="e.g. Jad"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          {errors.name && <p className="error">{errors.name}</p>}

          <input
            type="email"
            placeholder="e.g. jad@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <input
            type="number"
            placeholder="e.g. 22"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
          {errors.age && <p className="error">{errors.age}</p>}
          <button type="submit">{editingId ? 'Update' : 'Save'}</button>
        </form>

        <h2>Clients</h2>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {clients.map((client, index) => (
              <tr key={client.id}>
                <td>{index + 1}</td>
                <td>{client.name}</td>
                <td>{client.email}</td>
                <td>{client.age}</td>
                <td className="action-buttons">
                  <button className="btn edit" onClick={() => handleEdit(client)}>Edit</button>
                  <button className="btn delete" onClick={() => handleDelete(client.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
