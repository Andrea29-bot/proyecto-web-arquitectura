import React from "react";
import { Link } from "react-router-dom";

export default function DashboardAdmin() {

  const logout = () => {
    if (confirm("¿Deseas cerrar sesión?")) {
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <h2>Admin Panel</h2>

        <ul>
          <li>
            <Link to="/admin">🏠 Inicio</Link>
          </li>

          <li>
            <Link to="/projects">📁 Proyectos</Link>
          </li>

          <li>
            <Link to="/quotations/admin">💰 Cotizaciones</Link>
          </li>

          <li>
            <Link to="/settings">⚙ Configuración</Link>
          </li>

          <hr />

          <li>
            <strong>👥 Usuarios</strong>
          </li>

          <li style={{ paddingLeft: "20px" }}>
            <Link to="/admin/users">• Ver usuarios</Link>
          </li>

          <li style={{ paddingLeft: "20px" }}>
            <Link to="/admin/users/create">• Crear usuario</Link>
          </li>

          <hr />

          {/* BOTÓN CERRAR SESIÓN */}
          <li>
            <button 
              onClick={logout}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "10px",
                width: "100%",
                borderRadius: "6px",
                cursor: "pointer",
                marginTop: "10px"
              }}
            >
              🚪 Cerrar sesión
            </button>
          </li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <h1>Bienvenido Administrador</h1>
        <p>Desde aquí puedes gestionar todo el sistema.</p>
      </main>
    </div>
  );
}
