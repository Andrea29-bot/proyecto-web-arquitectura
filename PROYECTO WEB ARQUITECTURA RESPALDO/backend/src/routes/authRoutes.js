const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");

// Registro
router.post("/register", controller.register);

// Login
router.post("/login", controller.login);

// Obtener todos los usuarios
router.get("/all", controller.getAllUsers);

// Crear usuario desde admin
router.post("/create-by-admin", controller.createByAdmin);

// Eliminar usuario
router.delete("/delete/:id", controller.deleteUser);

// Obtener usuario por ID
router.get("/:id", controller.getUserById);

// Actualizar usuario
router.put("/update/:id", controller.updateUser);

module.exports = router;
