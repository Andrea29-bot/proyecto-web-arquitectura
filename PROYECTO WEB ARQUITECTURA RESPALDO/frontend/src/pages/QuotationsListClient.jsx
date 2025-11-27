import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function QuotationsListClient() {
  const [quotations, setQuotations] = useState([]);

  const data = JSON.parse(localStorage.getItem("userData")); // token + user

  useEffect(() => {
    if (!data?.token) return;

    fetch("http://localhost:3001/api/quotations/mine", {
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    })
      .then((res) => res.json())
      .then((json) => {
        setQuotations(json);
      })
      .catch((err) => console.error("Error cargando cotizaciones", err));
  }, []);

  return (
    <DashboardLayout>
      <h1 style={styles.title}>Mis Cotizaciones</h1>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Tipo</th>
            <th style={styles.th}>Proyecto</th>
            <th style={styles.th}>Detalles</th>
            <th style={styles.th}>Respuesta</th>
            <th style={styles.th}>Estado</th>
          </tr>
        </thead>

        <tbody>
          {quotations.length === 0 ? (
            <tr>
              <td colSpan="5" style={styles.empty}>
                No tienes cotizaciones aún.
              </td>
            </tr>
          ) : (
            quotations.map((q) => (
              <tr key={q.id} style={styles.tr}>
                <td style={styles.td}>{q.type}</td>
                <td style={styles.td}>{q.projectName}</td>
                <td style={styles.td}>{q.details}</td>

                {/* NUEVA COLUMNA: RESPUESTA DEL ADMIN */}
                <td style={styles.td}>
                  {q.response ? (
                    <span style={styles.responseBox}>{q.response}</span>
                  ) : (
                    <i style={{ color: "#888" }}>Sin respuesta aún</i>
                  )}
                </td>

                <td style={styles.td}>
                  <span style={styles.status(q.status)}>{q.status}</span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </DashboardLayout>
  );
}

const styles = {
  title: {
    fontSize: "30px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#003366",
  },

  table: {
    width: "100%",
    maxWidth: "1000px",
    borderCollapse: "collapse",
    marginTop: "10px",
    background: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    borderRadius: "10px",
    overflow: "hidden",
  },

  th: {
    background: "#f0f0f0",
    padding: "12px",
    borderBottom: "2px solid #ddd",
    textAlign: "left",
  },

  tr: {
    borderBottom: "1px solid #eee",
  },

  td: {
    padding: "12px",
    verticalAlign: "top",
  },

  empty: {
    padding: "20px",
    textAlign: "center",
    color: "#777",
  },

  responseBox: {
    display: "inline-block",
    background: "#e3f2fd",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #90caf9",
    color: "#0d47a1",
    maxWidth: "250px",
  },

  status: (s) => ({
    padding: "6px 10px",
    borderRadius: "6px",
    color: "white",
    background:
      s === "pending"
        ? "#fb8c00"
        : s === "assigned"
        ? "#0277bd"
        : s === "reviewed"
        ? "#6a1b9a"
        : "#2e7d32", // done
  }),
};
