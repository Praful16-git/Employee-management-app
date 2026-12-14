import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./db.js";
import employeeRoutes from "./routes/employees.js";

dotenv.config();
const app = express();
const port = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());

app.get("/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "healthy", database: "connected" });
  } catch {
    res.status(503).json({ status: "unhealthy", database: "disconnected" });
  }
});

app.use("/api/employees", employeeRoutes);

app.listen(port, "0.0.0.0", () => {
  console.log(`Employee API listening on port ${port}`);
});
