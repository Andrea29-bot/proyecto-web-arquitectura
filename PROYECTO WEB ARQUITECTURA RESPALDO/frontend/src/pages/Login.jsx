import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3001/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "Error en login");
      return;
    }

    // 🔥 GUARDAR TOKEN + USER EN UN SOLO OBJETO
    localStorage.setItem(
      "userData",
      JSON.stringify({
        token: data.token,
        user: data.user,
      })
    );

    // 🔥 Redirección por rol
    if (data.user.role === "admin") window.location.href = "/admin";
    if (data.user.role === "architect") window.location.href = "/architect";
    if (data.user.role === "client") window.location.href = "/client";
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Iniciar Sesión</h2>

      <form onSubmit={login} style={styles.form}>
        <input
          type="email"
          placeholder="Correo"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          Ingresar
        </button>
      </form>

      <p style={styles.registerText}>
        ¿No tienes cuenta?
        <Link to="/register" style={styles.registerLink}>
          Regístrate aquí
        </Link>
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "60px auto",
    padding: "30px",
    borderRadius: "10px",
    background: "white",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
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
  registerText: {
    marginTop: "15px",
    fontSize: "14px",
  },
  registerLink: {
    color: "#0077cc",
    fontWeight: "bold",
    textDecoration: "none",
  },
};
