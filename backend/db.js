const { Pool } = require('pg');
require('dotenv').config();

const connectionString = process.env.DATABASE_URL;

console.log('🔗 Connecting to:', connectionString ? connectionString.substring(0, 50) + '...' : 'MISSING URL');

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

const initDB = async () => {
  try {
    const client = await pool.connect();
    await client.query(`
      CREATE TABLE IF NOT EXISTS qr_codes (
        id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name        VARCHAR(255),
        type        VARCHAR(50)  NOT NULL,
        data        TEXT         NOT NULL,
        design      JSONB,
        image_url   TEXT,
        scan_count  INTEGER      DEFAULT 0,
        created_at  TIMESTAMP    DEFAULT NOW(),
        updated_at  TIMESTAMP    DEFAULT NOW()
      );
    `);
    client.release();
    console.log('✅ Database initialized successfully');
  } catch (err) {
    console.error('❌ Database error:', err.message);
  }
};

module.exports = { pool, initDB };