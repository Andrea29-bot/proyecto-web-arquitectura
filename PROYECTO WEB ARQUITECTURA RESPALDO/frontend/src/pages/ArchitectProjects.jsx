import React, { useEffect, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function ArchitectProjects() {
  const [projects, setProjects] = useState([]);

  const data = JSON.parse(localStorage.getItem("userData"));
  const token = data?.token;

  useEffect(() => {
    fetch("http://localhost:3001/api/architect-projects/mine", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((json) => setProjects(json));
  }, []);

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: "26px", marginBottom: "20px" }}>
        Mis Proyectos
      </h1>

      <div style={styles.cardContainer}>
        {projects.map((p) => (
          <div key={p.id} style={styles.card}>
            <img
              src={p.image_url}
              alt={p.title}
              style={styles.image}
              onError={(e) => (e.target.src = "https://via.placeholder.com/300")}
            />

            <h3 style={styles.title}>{p.title}</h3>
            <p style={styles.desc}>{p.description}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

/* 🎨 ESTILOS */
const styles = {
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  desc: {
    color: "#444",
    fontSize: "14px",
  },
};
