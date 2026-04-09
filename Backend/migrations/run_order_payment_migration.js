const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

async function run() {
  const migrationFile = path.join(__dirname, '2026-04-07_add_order_payment_fields.sql');
  const sql = fs.readFileSync(migrationFile, 'utf8');

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    multipleStatements: true
  });

  await conn.query(sql);

  const [rows] = await conn.query(
    "SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'orders' AND COLUMN_NAME IN ('payment_reference','paid_at') ORDER BY COLUMN_NAME",
    [process.env.DB_NAME]
  );

  await conn.end();

  const names = rows.map((r) => r.COLUMN_NAME).join(', ');
  console.log(`Migration applied. Found columns: ${names}`);

  if (rows.length !== 2) {
    process.exit(2);
  }
}

run().catch((error) => {
  console.error('Migration/verification failed');
  console.error('message:', error && error.message);
  console.error('code:', error && error.code);
  console.error('errno:', error && error.errno);
  console.error('sqlState:', error && error.sqlState);
  console.error('sqlMessage:', error && error.sqlMessage);
  if (error && error.stack) {
    console.error(error.stack);
  }
  process.exit(1);
});
