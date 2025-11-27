import React from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";

export default function DashboardClient() {
  return (
    <DashboardLayout>
      <div style={styles.header}>
        <h1 style={styles.title}>Panel del Cliente</h1>
        <p style={styles.subtitle}>
          Gestiona tus cotizaciones fácilmente desde aquí.
        </p>
      </div>

      <div style={styles.grid}>
        
        <Link to="/client/quotations/new" style={styles.card}>
          <h2 style={styles.cardTitle}>📄 Ver mis Cotizaciones</h2>
          <p style={styles.cardText}>
           Consulta tus cotizaciones enviadas.
          </p>
        </Link>

        <Link to="/client/quotations" style={styles.card}>
          <h2 style={styles.cardTitle}>📝 Solicitar Cotización</h2>
          <p style={styles.cardText}>
            Crea una nueva solicitud de cotización.
          </p>
        </Link>

      </div>
    </DashboardLayout>
  );
}

const styles = {
  header: {
    background: "#fb8c00",
    color: "white",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "30px",
  },
  title: {
    margin: 0,
    fontSize: "28px",
    fontWeight: "bold",
  },
  subtitle: {
    marginTop: "8px",
    fontSize: "16px",
  },

  grid: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },

  card: {
    flex: "1",
    minWidth: "250px",
    maxWidth: "300px",
    padding: "25px",
    background: "#fff",
    borderRadius: "12px",
    textDecoration: "none",
    color: "#333",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "0.3s",
  },

  cardTitle: {
    marginBottom: "10px",
    color: "#fb8c00",
    fontSize: "20px",
  },

  cardText: {
    fontSize: "15px",
    color: "#444",
  },
};
