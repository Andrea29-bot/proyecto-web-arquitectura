const Project = require("../models/Project");

// 📌 Obtener todos los proyectos
exports.getAll = async (req, res) => {
  try {
    const projects = await Project.findAll();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Crear proyecto
exports.create = async (req, res) => {
  try {
    const { title, description, image_url } = req.body;

    const project = await Project.create({
      title,
      description,
      image_url
    });

    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Actualizar proyecto
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, image_url } = req.body;

    await Project.update(
      { title, description, image_url },
      { where: { id } }
    );

    res.json({ message: "Proyecto actualizado" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Eliminar proyecto
exports.delete = async (req, res) => {
  try {
    const { id } = req.params;

    await Project.destroy({ where: { id } });

    res.json({ message: "Proyecto eliminado" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
