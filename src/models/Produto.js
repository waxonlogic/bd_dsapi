import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Produto = sequelize.define("produtos", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING(100), allowNull: false },
  preco: DataTypes.DOUBLE,
  quantidade: DataTypes.DOUBLE,
  categoria_id: DataTypes.INTEGER
});
