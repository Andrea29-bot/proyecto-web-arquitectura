import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function DashboardArchitect() {
  const data = JSON.parse(localStorage.getItem("userData"));
  const token = data?.token;
  const [name] = useState(data?.user?.name || "");

  return (
    <DashboardLayout>
      <h1 style={styles.title}>Panel del Arquitecto</h1>
      <h2 style={styles.subtitle}>Bienvenido, {name}</h2>

      <div style={styles.cardBox}>
        <div style={styles.card}>
          <h3 style={styles.cardNumber}>📄</h3>
          <p style={styles.cardLabel}>Cotizaciones asignadas</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardNumber}>📁</h3>
          <p style={styles.cardLabel}>Mis proyectos</p>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardNumber}>⬆️</h3>
          <p style={styles.cardLabel}>Subir proyectos</p>
        </div>
      </div>
    </DashboardLayout>
  );
}

const styles = {
  title: {
    fontSize: "32px",
    marginBottom: "10px",
    fontWeight: "bold",
    color: "#003366",
  },
  subtitle: {
    fontSize: "20px",
    marginBottom: "30px",
  },

  cardBox: {
    display: "flex",
    gap: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "220px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
  cardNumber: {
    fontSize: "40px",
    marginBottom: "10px",
  },
  cardLabel: {
    fontSize: "16px",
    fontWeight: "bold",
  },
};
