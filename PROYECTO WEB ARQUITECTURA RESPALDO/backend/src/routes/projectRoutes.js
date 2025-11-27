const express = require("express");
const router = express.Router();
const controller = require("../controllers/projectController");
const authMiddleware = require("../middleware/authMiddleware");

// Obtener todos
router.get("/", controller.getAll);

// Crear proyecto
router.post("/", authMiddleware, controller.create);

// Actualizar proyecto
router.put("/:id", authMiddleware, controller.update);

// Eliminar proyecto
router.delete("/:id", authMiddleware, controller.delete);

module.exports = router;
