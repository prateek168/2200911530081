import express from "express";
import { logger } from "../logging Middleware/logger.js";
import urlRoutes from "./routes.js";

const app = express();

app.use(express.json());
app.use(logger);

app.use("/shorturls", urlRoutes);

const PORT = 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
