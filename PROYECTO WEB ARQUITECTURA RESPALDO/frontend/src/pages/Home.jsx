import React from "react";
import "./home.css";

export default function Home() {
  return (
    <div className="home-container">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Construyendo Sueños</h2>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="#catalogo">Catálogo</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#vision">Visión & Misión</a></li>
          <li><a href="#historia">Historia</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li><a href="/login" className="login-btn">Login</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="hero">
        <h1>Construimos el futuro, renovamos tu presente</h1>
        <p>Arquitectura, construcción y remodelación con excelencia profesional.</p>
      </header>

      {/* CATÁLOGO */}
      <section id="catalogo" className="catalogo">
        <h2>Catálogo de Proyectos</h2>

        <div className="cards">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" />
            <h3>Casa Moderna</h3>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1499955085172-a104c9463ece" />
            <h3>Edificio Residencial</h3>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1599423300746-b62533397364" />
            <h3>Vivienda Familiar</h3>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1501183638710-841dd1904471" />
            <h3>Obra Gris</h3>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba" />
            <h3>Remodelaciones</h3>
          </div>

          <div className="card">
            <img src="https://images.unsplash.com/photo-1502005097973-6a7082348e28" />
            <h3>Diseño Arquitectónico</h3>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="servicios">
        <h2>Servicios</h2>
        <ul>
          <li>✔ Diseño arquitectónico personalizado</li>
          <li>✔ Construcción de viviendas y edificios</li>
          <li>✔ Remodelaciones completas y parciales</li>
          <li>✔ Renderizados y visualización 3D</li>
          <li>✔ Obras grises y estructuras</li>
          <li>✔ Asesoría técnica y planificación</li>
        </ul>
      </section>

      {/* VISIÓN Y MISIÓN */}
      <section id="vision" className="vision">
        <h2>Visión y Misión</h2>
        <p>
          Nuestra visión es convertirnos en un referente en diseño y construcción,
          creando espacios que inspiren y mejoren la calidad de vida.
        </p>
        <p>
          Nuestra misión es brindar soluciones arquitectónicas innovadoras,
          con calidad, responsabilidad y atención personalizada.
        </p>
      </section>

      {/* HISTORIA */}
      <section id="historia" className="historia">
        <h2>Nuestra Historia</h2>
        <p>
          Desde hace más de 10 años nos dedicamos al desarrollo de proyectos
          arquitectónicos, construcción de viviendas, obras grises y remodelaciones.
          Hemos trabajado con clientes que buscan transformar sus ideas en espacios
          funcionales y estéticos.
        </p>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="contacto">
        <h2>Contacto</h2>
        <p>¿Deseas iniciar tu proyecto? Contáctanos por WhatsApp:</p>

        <a
        href="https://wa.me/593980208620?text=Hola%20quiero%20más%20información%20sobre%20proyectos%20de%20construcción"
        target="_blank"
        className="whatsapp-btn"
        >
  💬 Hablar por WhatsApp
</a>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 Construyendo Sueños — Todos los derechos reservados.
      </footer>

    </div>
  );
}
