const Project = require("../models/Project");

exports.createProject = async (req, res) => {
  try {
    const { title, description, fileUrl } = req.body;

    if (!title || !description) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const project = await Project.create({
      title,
      description,
      image_url: fileUrl,   // tu columna
      userId: req.user.id   // arquitecto que sube el proyecto
    });

    res.json({ message: "Proyecto subido exitosamente", project });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error al subir el proyecto" });
  }
};

exports.getMyProjects = async (req, res) => {
  try {
    const projects = await Project.findAll({
      where: { userId: req.user.id }
    });

    res.json(projects);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Error obteniendo los proyectos" });
  }
};
