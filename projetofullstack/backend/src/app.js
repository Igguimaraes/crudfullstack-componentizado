import express from "express";
import cors from "cors";
import useRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/users", useRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    data: null,
    error: "Erro interno do servidor",
  });
});

export default app;
