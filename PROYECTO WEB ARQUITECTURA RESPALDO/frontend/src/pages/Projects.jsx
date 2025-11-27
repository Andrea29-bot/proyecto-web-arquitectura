import React, { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    image_url: ""
  });

  const loadProjects = () => {
    fetch("http://localhost:3001/api/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data))
      .catch(() => alert("Error cargando proyectos"));
  };

  useEffect(() => loadProjects(), []);

  const createProject = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) return alert("Error creando proyecto");

    alert("Proyecto creado correctamente");
    setForm({ title: "", description: "", image_url: "" });
    loadProjects();
  };

  const updateProject = async (id) => {
    const res = await fetch(`http://localhost:3001/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!res.ok) return alert("Error actualizando proyecto");

    alert("Proyecto actualizado");
    setEditing(null);
    loadProjects();
  };

  const deleteProject = async (id) => {
    if (!confirm("¿Eliminar este proyecto?")) return;

    const res = await fetch(`http://localhost:3001/api/projects/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) return alert("Error eliminando proyecto");

    alert("Proyecto eliminado");
    loadProjects();
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Gestión de Proyectos</h2>

      {/* FORMULARIO DE CREACIÓN */}
      <form onSubmit={createProject} style={styles.form}>
        <input
          type="text"
          placeholder="Título del proyecto"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={styles.input}
          required
        />

        <input
          type="text"
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          style={styles.input}
          required
        />

        <input
          type="text"
          placeholder="URL de imagen"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          style={styles.input}
          required
        />

        <button style={styles.createBtn}>Crear Proyecto</button>
      </form>

      {/* GRID DE TARJETAS */}
      <div style={styles.grid}>
        {projects.map((p) => (
          <div key={p.id} style={styles.card}>
            
            <img src={p.image_url} alt="" style={styles.image} />

            {editing === p.id ? (
              <>
                <input
                  style={styles.input}
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                />

                <textarea
                  style={styles.textarea}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />

                <input
                  style={styles.input}
                  value={form.image_url}
                  onChange={(e) =>
                    setForm({ ...form, image_url: e.target.value })
                  }
                />

                <button
                  style={styles.saveBtn}
                  onClick={() => updateProject(p.id)}
                >
                  Guardar
                </button>
              </>
            ) : (
              <>
                <h3 style={styles.cardTitle}>{p.title}</h3>
                <p style={styles.cardDesc}>{p.description}</p>

                <div style={styles.actions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => {
                      setEditing(p.id);
                      setForm(p);
                    }}
                  >
                    Editar
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => deleteProject(p.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { padding: "30px" },
  title: { fontSize: "32px", fontWeight: "bold", marginBottom: "20px" },

  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "30px",
  },

  input: {
    padding: "10px",
    fontSize: "14px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "200px",
  },

  textarea: {
    width: "200px",
    height: "80px",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  createBtn: {
    background: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
  },

  card: {
    background: "white",
    borderRadius: "10px",
    padding: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "5px",
  },

  cardDesc: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "10px",
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
  },

  editBtn: {
    background: "#ffc107",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  deleteBtn: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  saveBtn: {
    background: "green",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px",
  },
};
