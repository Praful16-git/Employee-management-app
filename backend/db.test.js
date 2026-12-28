import test from "node:test";
import assert from "node:assert";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

test("PostgreSQL connection and employee table test", async () => {
    try {
        const result = await pool.query(
            "SELECT * FROM employees ORDER BY id"
        );

        assert.ok(result.rows.length >= 1);
        assert.ok(result.rows[0].name);
        assert.ok(result.rows[0].email);

    } finally {
        await pool.end();
    }
});
