import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function QuotationsArchitect() {
  const data = JSON.parse(localStorage.getItem("userData"));
  const token = data?.token;

  const [quotations, setQuotations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [responseText, setResponseText] = useState("");

  const loadAssigned = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/quotations/assigned", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      setQuotations(json);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const accept = async (id) => {
    await fetch(`http://localhost:3001/api/quotations/accept/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAssigned();
  };

  const reject = async (id) => {
    await fetch(`http://localhost:3001/api/quotations/reject/${id}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    });
    loadAssigned();
  };

  const sendResponse = async () => {
    await fetch(`http://localhost:3001/api/quotations/respond/${selected}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ response: responseText }),
    });

    alert("Respuesta enviada");

    setSelected(null);
    setResponseText("");
    loadAssigned();
  };

  useEffect(() => {
    loadAssigned();
  }, []);

  return (
    <DashboardLayout>
      <h1 style={styles.title}>Cotizaciones Asignadas</h1>

      {quotations.length === 0 ? (
        <p>No tienes cotizaciones asignadas aún.</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Cliente</th>
              <th>Tipo</th>
              <th>Proyecto</th>
              <th>Detalles</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {quotations.map((q) => (
              <tr key={q.id}>
                <td>{q.User?.name}</td>
                <td>{q.type}</td>
                <td>{q.projectName}</td>
                <td>{q.details}</td>
                <td>
                  <span style={styles.status(q.status)}>
                    {q.status === "done" ? "listo" : q.status}
                  </span>
                </td>

                <td>
                  <button style={styles.btnAccept} onClick={() => accept(q.id)}>
                    Aceptar
                  </button>

                  <button style={styles.btnReject} onClick={() => reject(q.id)}>
                    Rechazar
                  </button>

                  <button style={styles.btnReply} onClick={() => setSelected(q.id)}>
                    Responder
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selected && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>Responder cotización #{selected}</h3>

            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              style={styles.textarea}
            />

            <button onClick={sendResponse} style={styles.btnModalSend}>
              Enviar respuesta
            </button>

            <button
              onClick={() => {
                setSelected(null);
                setResponseText("");
              }}
              style={styles.btnModalCancel}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

const styles = {
  title: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#003366",
  },

  table: {
    width: "100%",
    background: "white",
    borderRadius: "10px",
    borderCollapse: "collapse",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  status: (s) => ({
    padding: "6px 10px",
    borderRadius: "6px",
    color: "white",
    background:
      s === "pending"
        ? "#fb8c00"
        : s === "accepted"
        ? "#2e7d32"
        : s === "rejected"
        ? "#c62828"
        : s === "reviewed"
        ? "#6a1b9a"
        : "#0277bd",
  }),

  btnAccept: {
    padding: "6px 10px",
    background: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "6px",
    marginRight: "5px",
    cursor: "pointer",
  },

  btnReject: {
    padding: "6px 10px",
    background: "#c62828",
    color: "white",
    border: "none",
    borderRadius: "6px",
    marginRight: "5px",
    cursor: "pointer",
  },

  btnReply: {
    padding: "6px 10px",
    background: "#0277bd",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  modal: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    background: "rgba(0,0,0,0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  modalContent: {
    background: "white",
    padding: "20px",
    width: "100%",
    maxWidth: "450px",
    borderRadius: "10px",
  },

  modalTitle: {
    fontSize: "20px",
    marginBottom: "10px",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  btnModalSend: {
    background: "#0066cc",
    padding: "10px",
    color: "white",
    border: "none",
    borderRadius: "6px",
    width: "100%",
    marginBottom: "10px",
    cursor: "pointer",
  },

  btnModalCancel: {
    background: "#aaa",
    padding: "10px",
    color: "white",
    border: "none",
    borderRadius: "6px",
    width: "100%",
    cursor: "pointer",
  },
};
