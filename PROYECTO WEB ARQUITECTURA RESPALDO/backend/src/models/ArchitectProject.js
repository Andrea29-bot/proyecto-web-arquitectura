const { DataTypes } = require("sequelize");
const sequelize = require("../config");
const User = require("./User");

const ArchitectProject = sequelize.define("ArchitectProject", {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fileUrl: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

// Relación: Un arquitecto puede subir muchos proyectos
User.hasMany(ArchitectProject);
ArchitectProject.belongsTo(User);

module.exports = ArchitectProject;
