const express = require("express");
const router = express.Router();

const { createProject, getMyProjects } = require("../controllers/architectProjectController");
const authMiddleware = require("../middleware/authMiddleware");

// Crear proyecto
router.post("/create", authMiddleware, createProject);

// Obtener proyectos del arquitecto
router.get("/mine", authMiddleware, getMyProjects);

module.exports = router;
