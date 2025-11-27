import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
  });

  // Cargar datos del usuario
  useEffect(() => {
    fetch(`http://localhost:3001/api/auth/user/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setForm({
          name: data.name,
          email: data.email,
          role: data.role,
        });
      })
      .catch((err) => console.error("Error cargando usuario", err));
  }, [id]);

  const updateUser = async (e) => {
    e.preventDefault();

    const res = await fetch(`http://localhost:3001/api/auth/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    alert(data.message);

    navigate("/admin/users");
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Editar Usuario</h2>

      <form onSubmit={updateUser} style={styles.form}>
        <label>Nombre</label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <label>Rol</label>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="admin">Administrador</option>
          <option value="architect">Arquitecto</option>
          <option value="client">Cliente</option>
        </select>

        <button type="submit" style={styles.saveBtn}>
          Guardar Cambios
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    margin: "40px auto",
    maxWidth: "600px",
    background: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "28px",
    marginBottom: "20px",
    fontWeight: "bold",
    color: "#003366",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  saveBtn: {
    marginTop: "15px",
    padding: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
};
