import { Router } from "express";
import pool from "../db.js";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email, department, created_at FROM employees ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("List employees failed:", error.message);
    res.status(500).json({ error: "Unable to retrieve employees" });
  }
});

router.post("/", async (req, res) => {
  const { name, email, department } = req.body;
  if (![name, email, department].every(value => typeof value === "string" && value.trim())) {
    return res.status(400).json({ error: "Name, email and department are required" });
  }

  try {
    const result = await pool.query(
      `INSERT INTO employees (name, email, department)
       VALUES ($1, $2, $3)
       RETURNING id, name, email, department, created_at`,
      [name.trim(), email.trim().toLowerCase(), department.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23505") return res.status(409).json({ error: "Email already exists" });
    console.error("Create employee failed:", error.message);
    res.status(500).json({ error: "Unable to create employee" });
  }
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ error: "Invalid employee ID" });

  try {
    const result = await pool.query("DELETE FROM employees WHERE id = $1 RETURNING id", [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Employee not found" });
    res.status(204).send();
  } catch (error) {
    console.error("Delete employee failed:", error.message);
    res.status(500).json({ error: "Unable to delete employee" });
  }
});

export default router;
