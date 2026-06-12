import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

const run = async () => {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  });

  console.log("✅ Connected to DB:", process.env.DB_NAME);

  // Check existing columns
  const [cols] = await conn.execute("SHOW COLUMNS FROM room_villas");
  console.log("Current columns:", cols.map(c => c.Field));

  const hasImages = cols.some(c => c.Field === "images");
  const hasRoomType = cols.some(c => c.Field === "room_type");

  if (!hasImages) {
    await conn.execute("ALTER TABLE room_villas ADD COLUMN images TEXT NULL");
    console.log("✅ Added 'images' column (JSON array of filenames)");
  } else {
    console.log("ℹ️  'images' column already exists");
  }

  if (!hasRoomType) {
    await conn.execute(
      "ALTER TABLE room_villas ADD COLUMN room_type VARCHAR(50) NULL DEFAULT 'Deluxe Room'"
    );
    console.log("✅ Added 'room_type' column");
  } else {
    console.log("ℹ️  'room_type' column already exists");
  }

  // Migrate existing single image data to images array
  const [rows] = await conn.execute(
    "SELECT id, image FROM room_villas WHERE images IS NULL AND image IS NOT NULL"
  );
  for (const row of rows) {
    await conn.execute(
      "UPDATE room_villas SET images = ? WHERE id = ?",
      [JSON.stringify([row.image]), row.id]
    );
  }
  if (rows.length > 0) {
    console.log(`✅ Migrated ${rows.length} existing records to new images format`);
  }

  const [final] = await conn.execute("SHOW COLUMNS FROM room_villas");
  console.log("\n📋 Final table columns:", final.map(c => `${c.Field} (${c.Type})`));

  await conn.end();
  console.log("\n🎉 Migration complete!");
};

run().catch(err => {
  console.error("❌ Migration failed:", err.message);
  process.exit(1);
});
