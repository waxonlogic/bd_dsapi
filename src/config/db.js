import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("bd_dsapi", "root", "", {
  host: "localhost",
  dialect: "mysql",
});
