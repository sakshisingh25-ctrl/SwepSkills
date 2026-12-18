import pool from "./db.js";

try {
    const result = await pool.query("SELECT NOW()");

    console.log("Database connected successfully!");
    console.log("Current database time:", result.rows[0].now);

} catch (error) {
    console.error("Database connection failed:", error.message);

} finally {
    await pool.end();
}
