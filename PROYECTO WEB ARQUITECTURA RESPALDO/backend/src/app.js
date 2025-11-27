const express = require('express');
const app = express();
const cors = require('cors');
const bcrypt = require("bcrypt");

// Middlewares
app.use(cors());
app.use(express.json());

// Importar conexión y modelos
const sequelize = require('./config');
const User = require('./models/User'); 
require('./models/Project');
require('./models/Quotation');

// 🔥 Crear administrador automáticamente
async function crearAdmin() {
  try {
    const existe = await User.findOne({ where: { email: "admin@admin.com" } });

    if (!existe) {
      const hashed = await bcrypt.hash("123456", 10);

      await User.create({
        name: "Administrador",
        email: "admin@admin.com",
        password: hashed,
        role: "admin"
      });

      console.log("✔ ADMIN creado automáticamente");
    } else {
      console.log("✔ ADMIN ya existe");
    }
  } catch (error) {
    console.error("❌ Error creando admin:", error);
  }
}

// Sincronizar tablas y crear admin
sequelize.sync()
  .then(() => {
    console.log("📌 Tablas creadas / actualizadas");
    crearAdmin();
  })
  .catch(err => {
    console.error("❌ Error al sincronizar tablas:", err);
  });

// RUTAS CORRECTAS
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/quotations', require('./routes/quotationRoutes'));
app.use("/api/architect-projects", require("./routes/architectProjectRoutes"));

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// INICIAR SERVIDOR
app.listen(3001, () => {
  console.log('Backend running on 3001');
});
