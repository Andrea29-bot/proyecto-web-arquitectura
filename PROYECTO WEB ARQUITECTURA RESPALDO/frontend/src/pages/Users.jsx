import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";

export default function Users() {
  const [users, setUsers] = useState([]);

  // Cargar usuarios
  useEffect(() => {
    fetch("http://localhost:3001/api/auth/all")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error cargando usuarios", err));
  }, []);

  // Eliminar usuario
  const deleteUser = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este usuario?")) return;

    await fetch(`http://localhost:3001/api/auth/delete/${id}`, {
      method: "DELETE",
    });

    setUsers(users.filter((u) => u.id !== id));
  };

  return (
    <DashboardLayout>
      <div style={styles.container}>
        <h1 style={styles.title}>Usuarios Registrados</h1>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Nombre</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Rol</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" style={styles.empty}>
                  No hay usuarios registrados
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} style={styles.tr}>
                  <td style={styles.td}>{u.id}</td>
                  <td style={styles.td}>{u.name}</td>
                  <td style={styles.td}>{u.email}</td>
                  <td style={styles.td}>{u.role}</td>

                  <td style={styles.td}>
                    <Link
                      to={`/admin/users/edit/${u.id}`}
                      style={styles.btnEdit}
                    >
                      ✏ Editar
                    </Link>

                    <button
                      onClick={() => deleteUser(u.id)}
                      style={styles.btnDelete}
                    >
                      🗑 Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

// estilos sin cambios
const styles = {
  container: {
    padding: "40px",
    maxWidth: "1000px",
    margin: "auto",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "25px",
    color: "#003366",
    textAlign: "center",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "white",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
  },

  th: {
    backgroundColor: "#f2f2f2",
    padding: "12px",
    borderBottom: "1px solid #ccc",
    textAlign: "left",
    fontWeight: "bold",
  },

  tr: {
    borderBottom: "1px solid #eee",
  },

  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
    color: "#333",
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#777",
  },

  btnEdit: {
    backgroundColor: "#4CAF50",
    color: "white",
    padding: "6px 10px",
    marginRight: "10px",
    borderRadius: "5px",
    textDecoration: "none",
    fontSize: "14px",
  },

  btnDelete: {
    backgroundColor: "#d9534f",
    color: "white",
    padding: "6px 10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px",
  },
};
