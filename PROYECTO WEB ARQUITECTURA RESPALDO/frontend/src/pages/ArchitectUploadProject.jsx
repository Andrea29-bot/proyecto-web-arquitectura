import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";

export default function ArchitectUploadProject() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const data = JSON.parse(localStorage.getItem("userData"));
  const token = data?.token;

  const upload = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/architect-projects/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,   // 🔥 NECESARIO
      },
      body: JSON.stringify({
        title,
        description,
        image_url: imageUrl,
      }),
    });

    const json = await res.json();

    if (res.ok) {
      alert("Proyecto subido correctamente ✔️");
      setTitle("");
      setDescription("");
      setImageUrl("");
    } else {
      alert(json.error || "Error al subir proyecto ❌");
    }
  };

  return (
    <DashboardLayout>
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Subir Proyecto
      </h1>

      <form
        onSubmit={upload}
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "600px",
        }}
      >
        <label>Título</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={input}
        />

        <label>Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={textarea}
        />

        <label>Imagen / enlace del proyecto</label>
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="Pega una URL de imagen"
          style={input}
        />

        <button style={btn}>Subir</button>
      </form>
    </DashboardLayout>
  );
}

const input = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const textarea = {
  width: "100%",
  height: "120px",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#005bbb",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
