import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Pedido = sequelize.define("pedidos", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  horario: DataTypes.DATE,
  endereco: DataTypes.STRING(200),
  cliente_id: DataTypes.INTEGER
});
