const { DataTypes } = require("sequelize");
const sequelize = require("../config");
const User = require("./User");

const Project = sequelize.define("Project", {
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  image_url: {
    type: DataTypes.STRING,
    allowNull: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

// Relaciones
User.hasMany(Project);
Project.belongsTo(User);

module.exports = Project;
