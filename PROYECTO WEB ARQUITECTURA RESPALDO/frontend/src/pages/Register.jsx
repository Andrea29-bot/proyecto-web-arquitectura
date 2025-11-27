import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "client"  // ← SIEMPRE CLIENTE
  });

  const register = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Error registrando");
      return;
    }

    alert("Cuenta creada correctamente");
    window.location.href = "/login";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Crear Cuenta</h2>

      <form onSubmit={register} style={styles.form}>

        <input
          type="text"
          placeholder="Nombre completo"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
          style={styles.input}
        />

        {/* Rol fijo oculto */}
        <input type="hidden" value="client" />

        <button type="submit" style={styles.button}>
          Registrarse
        </button>
      </form>

      <p style={styles.loginText}>
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" style={styles.loginLink}>
          Inicia sesión aquí
        </Link>
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "420px",
    margin: "60px auto",
    padding: "30px",
    borderRadius: "12px",
    background: "white",
    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
    textAlign: "center",
  },

  title: {
    fontSize: "26px",
    marginBottom: "20px",
    color: "#003366",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },

  button: {
    padding: "12px",
    backgroundColor: "#003366",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },

  loginText: {
    marginTop: "15px",
    fontSize: "14px",
  },

  loginLink: {
    color: "#0077cc",
    fontWeight: "bold",
    textDecoration: "none",
  },
};
