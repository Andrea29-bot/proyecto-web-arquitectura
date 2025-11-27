import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function QuotationsClient() {
  const [type, setType] = useState("");
  const [projectName, setProjectName] = useState("");
  const [details, setDetails] = useState("");

  const data = JSON.parse(localStorage.getItem("userData"));

  const sendQuotation = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/quotations/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${data.token}`,
      },
      body: JSON.stringify({
        type,
        projectName,
        details,
      }),
    });

    const json = await res.json();

    if (!res.ok) {
      alert(json.error || "Error enviando la cotización");
      return;
    }

    alert("Cotización enviada correctamente ✔");

    // Limpiar campos
    setType("");
    setProjectName("");
    setDetails("");
  };

  return (
    <DashboardLayout>
      <h1 style={styles.title}>Solicitar Cotización</h1>

      <form onSubmit={sendQuotation} style={styles.form}>
        <label style={styles.label}>Tipo de proyecto</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={styles.input}
          required
        >
          <option value="">Seleccione...</option>
          <option value="Casa">Casa</option>
          <option value="Departamento">Departamento</option>
          <option value="Local comercial">Local comercial</option>
          <option value="Remodelación">Remodelación</option>
        </select>

        <label style={styles.label}>Nombre del proyecto</label>
        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          style={styles.input}
          required
        />

        <label style={styles.label}>Detalles</label>
        <textarea
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          style={styles.textarea}
          required
        />

        <button type="submit" style={styles.button}>
          Enviar Cotización
        </button>
      </form>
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

  form: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    maxWidth: "600px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  label: { fontWeight: "bold", marginBottom: "5px", display: "block" },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #bbb",
    marginBottom: "15px",
  },

  textarea: {
    width: "100%",
    padding: "10px",
    height: "120px",
    borderRadius: "5px",
    border: "1px solid #bbb",
    marginBottom: "15px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#fb8c00",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "16px",
  },
};
