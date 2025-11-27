import React, { useState } from "react";
import { useParams } from "react-router-dom";

export default function ChangePassword() {
  const { id } = useParams();
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    await fetch(`http://localhost:3000/users/${id}/password`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    alert("Contraseña actualizada");
    window.location.href = "/admin/users";
  };

  return (
    <div className="container">
      <h1>Cambiar Contraseña</h1>

      <form onSubmit={submit}>
        <label>Nueva contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button className="button">Actualizar</button>
      </form>
    </div>
  );
}
