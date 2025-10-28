import app from "./src/app.js";
import { sequelize } from "./src/config/db.js";

const PORT = 3000;

sequelize.sync({ alter: true }).then(() => {
  console.log("Banco sincronizado com sucesso!");
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
});
