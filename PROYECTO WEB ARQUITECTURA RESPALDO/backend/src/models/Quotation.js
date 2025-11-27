const { DataTypes } = require("sequelize");
const sequelize = require("../config");
const User = require("./User");

const Quotation = sequelize.define("Quotation", {
  type: {
    type: DataTypes.STRING,
    allowNull: true
  },

  projectName: {
    type: DataTypes.STRING,
    allowNull: true
  },

  details: {
    type: DataTypes.TEXT,
    allowNull: false
  },

  status: {
    type: DataTypes.ENUM("pending", "assigned", "reviewed", "done"),
    defaultValue: "pending"
  },
  response: {
  type: DataTypes.TEXT,
  allowNull: true
},
response: {
  type: DataTypes.TEXT,
  allowNull: true
},
 status: {
    type: DataTypes.ENUM("pending", "assigned", "reviewed", "done"),
    defaultValue: "pending"
 }    
});

// Relaciones
User.hasMany(Quotation);
Quotation.belongsTo(User);

module.exports = Quotation;
