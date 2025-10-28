import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import produtoRoutes from "./routes/produtoRoutes.js";

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/produtos", produtoRoutes);

export default app;
