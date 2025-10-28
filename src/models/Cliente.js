import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Cliente = sequelize.define("clientes", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING(100), allowNull: false },
  altura: DataTypes.DOUBLE,
  nascim: DataTypes.DATE,
  cidade_id: DataTypes.INTEGER
});
