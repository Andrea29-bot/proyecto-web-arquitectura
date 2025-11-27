const express = require("express");
const router = express.Router();

const {
  clientCreate,
  getMine,
  getAll,
  assign,
  getAssigned,
  accept,
  rejectQuotation,
  respond
} = require("../controllers/quotationController");

const authMiddleware = require("../middleware/authMiddleware");

/* --------------------------
   🔥 Validar rol Arquitecto
--------------------------- */
function isArchitect(req, res, next) {
  if (req.user.role !== "architect") {
    return res.status(403).json({ error: "Acceso solo para arquitectos" });
  }
  next();
}

/* --------------------------
   🔥 Validar rol Admin
--------------------------- */
function isAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.status(403).json({ error: "Acceso solo para administradores" });
  }
  next();
}

/* ----------------------------
   📌 CLIENTE
----------------------------- */
router.post("/create", authMiddleware, clientCreate);
router.get("/mine", authMiddleware, getMine);

/* ----------------------------
   📌 ADMIN
----------------------------- */
router.get("/all", authMiddleware, isAdmin, getAll);
router.put("/assign/:id", authMiddleware, isAdmin, assign);

/* ----------------------------
   📌 ARQUITECTO
----------------------------- */

// Cotizaciones asignadas
router.get("/assigned", authMiddleware, isArchitect, getAssigned);

// Aceptar cotización
router.put("/accept/:id", authMiddleware, isArchitect, accept);

// Rechazar cotización
router.put("/reject/:id", authMiddleware, isArchitect, rejectQuotation);

// Responder cotización
router.put("/respond/:id", authMiddleware, isArchitect, respond);

module.exports = router;
