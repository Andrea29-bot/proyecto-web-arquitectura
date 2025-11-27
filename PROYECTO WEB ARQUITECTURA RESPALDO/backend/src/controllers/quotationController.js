const Quotation = require("../models/Quotation");
const User = require("../models/User");

/* -------------------------
   📌 Crear cotización
------------------------- */
exports.clientCreate = async (req, res) => {
  try {
    const { type, projectName, details } = req.body;

    const quotation = await Quotation.create({
      type,
      projectName,
      details,
      status: "pending",
      UserId: req.user.id,
    });

    res.json({ message: "Cotización enviada", quotation });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Cotizaciones del cliente
------------------------- */
exports.getMine = async (req, res) => {
  try {
    const quotations = await Quotation.findAll({
      where: { UserId: req.user.id }
    });

    res.json(quotations);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Todas las cotizaciones (ADMIN)
------------------------- */
exports.getAll = async (req, res) => {
  try {
    const quotations = await Quotation.findAll({
      include: [
        { model: User, attributes: ["id", "name", "email"] }
      ],
      order: [["createdAt", "DESC"]]
    });

    res.json(quotations);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Asignar cotización a un arquitecto
------------------------- */
exports.assign = async (req, res) => {
  try {
    const { id } = req.params;
    const { architectId } = req.body;

    await Quotation.update(
      { assignedTo: architectId, status: "assigned" },
      { where: { id } }
    );

    res.json({ message: "Cotización asignada correctamente" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Cotizaciones asignadas (Arquitecto)
------------------------- */
exports.getAssigned = async (req, res) => {
  try {
    const quotations = await Quotation.findAll({
      where: { assignedTo: req.user.id },
      include: [
        { model: User, attributes: ["id", "name", "email"] }
      ],
      order: [["createdAt", "DESC"]]
    });

    res.json(quotations);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Aceptar cotización (Arquitecto)
------------------------- */
exports.accept = async (req, res) => {
  try {
    await Quotation.update(
      { status: "accepted" },
      { where: { id: req.params.id } }
    );

    res.json({ message: "Cotización aceptada" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Rechazar cotización (Arquitecto)
------------------------- */
exports.rejectQuotation = async (req, res) => {
  try {
    await Quotation.update(
      { status: "rejected" },
      { where: { id: req.params.id } }
    );

    res.json({ message: "Cotización rechazada" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* -------------------------
   📌 Responder cotización
------------------------- */
exports.respond = async (req, res) => {
  try {
    const { id } = req.params;
    const { response } = req.body;

    await Quotation.update(
      { response, status: "done" },
      { where: { id } }
    );

    res.json({ message: "Respuesta enviada al cliente" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
