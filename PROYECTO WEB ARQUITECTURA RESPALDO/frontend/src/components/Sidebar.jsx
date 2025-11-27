import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  return (
    <div>
      <h2 style={{ color: "white", marginBottom: "20px" }}>Menú</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

        {/* ===================== ADMIN ===================== */}
        {role === "admin" && (
          <>
            <Link to="/admin" style={linkStyle}>🏠 Panel Admin</Link>
            <Link to="/projects" style={linkStyle}>📁 Proyectos</Link>
            <Link to="/quotations/admin" style={linkStyle}>💰 Cotizaciones</Link>
            <Link to="/admin/users" style={linkStyle}>👥 Usuarios</Link>
            <Link to="/admin/users/create" style={linkStyle}>➕ Crear Usuario</Link>
          </>
        )}

        {/* =================== ARCHITECT ==================== */}
        {role === "architect" && (
          <>
            <Link to="/architect" style={linkStyle}>🏠 Panel Arquitecto</Link>
            <Link to="/architect/projects" style={linkStyle}>📁 Mis Proyectos</Link>
            <Link to="/architect/projects/upload" style={linkStyle}>⬆️ Subir Proyecto</Link>
            <Link to="/quotations/architect" style={linkStyle}>📄 Cotizaciones Asignadas</Link>
          </>
        )}

        {/* ===================== CLIENT ====================== */}
        {role === "client" && (
          <>
            <Link to="/client" style={linkStyle}>🏠 Panel Cliente</Link>
            <Link to="/client/quotations" style={linkStyle}>📝 Solicitar Cotización</Link>
            <Link to="/client/my-quotations" style={linkStyle}>📄 Mis Cotizaciones</Link>
          </>
        )}

        {/* ====================== LOGOUT ===================== */}
        <button
          onClick={() => {
            localStorage.removeItem("userData");
            window.location.href = "/login";
          }}
          style={{
            marginTop: "20px",
            padding: "10px",
            background: "#d9534f",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          🚪 Cerrar Sesión
        </button>

      </nav>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  padding: "10px",
  background: "#33475b",
  borderRadius: "6px",
  display: "block",
};
