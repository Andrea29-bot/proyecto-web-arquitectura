import React from "react";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children }) {
  // Aquí obtenemos el userData
  const data = JSON.parse(localStorage.getItem("userData"));

  // Rol correcto (admin, architect, client)
  const role = data?.user?.role;

  return (
    <div style={{ display: "flex" }}>
      
      {/* Sidebar recibe el role CORRECTO */}
      <div style={{
        width: "250px",
        minHeight: "100vh",
        background: "#1d2b39",
        padding: "20px"
      }}>
        <Sidebar role={role} />
      </div>

      {/* CONTENIDO */}
      <div style={{ flex: 1, padding: "20px" }}>
        {children}
      </div>
    </div>
  );
}
