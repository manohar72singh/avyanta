import pool from './config/db.js';

async function migrate() {
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS settings (
        setting_key VARCHAR(100) PRIMARY KEY,
        setting_value TEXT
      );
    `;
    await pool.query(createTableQuery);
    console.log("Settings table created successfully.");
  } catch (error) {
    console.error("Error creating table:", error);
  } finally {
    process.exit();
  }
}

migrate();
