import React, { useEffect, useState } from "react";

export default function QuotationsAdmin() {
  const [list, setList] = useState([]);
  const [selected, setSelected] = useState(null);
  const [responseText, setResponseText] = useState("");

  const data = JSON.parse(localStorage.getItem("userData"));
  const token = data?.token;

  const load = async () => {
    try {
      const res = await fetch("http://localhost:3001/api/quotations/all", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const json = await res.json();
      setList(json);
    } catch (error) {
      console.error("Error cargando cotizaciones:", error);
      alert("Error cargando cotizaciones");
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Cotizaciones enviadas por clientes</h1>

      {list.length === 0 && <p>No hay cotizaciones aún.</p>}

      {list.length > 0 && (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Cliente</th>
              <th style={styles.th}>Tipo</th>
              <th style={styles.th}>Proyecto</th>
              <th style={styles.th}>Detalles</th>
              <th style={styles.th}>Estado</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {list.map((q) => (
              <tr key={q.id} style={styles.tr}>
                <td style={styles.td}>{q.id}</td>
                <td style={styles.td}>{q.User?.name}</td>
                <td style={styles.td}>{q.type}</td>
                <td style={styles.td}>{q.projectName}</td>
                <td style={styles.td}>{q.details}</td>

                <td style={styles.td}>
                  <span style={styles.status(q.status)}>
                    {q.status === "done" ? "listo" : q.status}
                  </span>
                </td>

                <td style={styles.td}>
                  <button
                    style={styles.btnResponder}
                    onClick={() => setSelected(q.id)}
                  >
                    Responder
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* MODAL DE RESPUESTA */}
      {selected && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <h3 style={styles.modalTitle}>
              Responder cotización #{selected}
            </h3>

            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              style={styles.textarea}
              placeholder="Escribe aquí tu respuesta..."
            />

            <div style={styles.buttonsBox}>
              <button
                style={styles.btnEnviar}
                onClick={async () => {
                  await fetch(
                    `http://localhost:3001/api/quotations/respond/${selected}`,
                    {
                      method: "PUT",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                      },
                      body: JSON.stringify({ response: responseText }),
                    }
                  );

                  alert("Respuesta enviada correctamente ✔");
                  setSelected(null);
                  setResponseText("");
                  load();
                }}
              >
                Enviar respuesta
              </button>

              <button
                style={styles.btnCancelar}
                onClick={() => {
                  setSelected(null);
                  setResponseText("");
                }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: { padding: "20px" },

  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#003366",
  },

  /* Tabla */
  table: {
    width: "100%",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    borderCollapse: "collapse",
  },

  th: {
    padding: "12px",
    background: "#f7f7f7",
    borderBottom: "2px solid #ddd",
    textAlign: "left",
  },

  tr: {
    borderBottom: "1px solid #eee",
  },

  td: { padding: "12px" },

  /* Estados */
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
        : "#2e7d32",
  }),

  btnResponder: {
    padding: "8px 12px",
    background: "#4a90e2",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },

  /* Modal */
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
    padding: "20px",
  },

  modalContent: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "500px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  },

  modalTitle: {
    marginBottom: "10px",
    fontSize: "22px",
    fontWeight: "bold",
    color: "#003366",
  },

  textarea: {
    width: "100%",
    height: "140px",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #bbb",
    resize: "none",
    marginBottom: "10px",
  },

  buttonsBox: {
    display: "flex",
    justifyContent: "space-between",
  },

  btnEnviar: {
    padding: "10px 15px",
    background: "#0066cc",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  btnCancelar: {
    padding: "10px 15px",
    background: "#aaa",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
