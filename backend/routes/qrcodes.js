const express    = require('express');
const router     = express.Router();
const { pool }   = require('../db');

// ── GET all QR codes ──────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { search, type } = req.query;
    let query  = 'SELECT * FROM qr_codes';
    let params = [];
    let conditions = [];

    if (search) {
      params.push(`%${search}%`);
      conditions.push(`(name ILIKE $${params.length} OR data ILIKE $${params.length})`);
    }

    if (type && type !== 'all') {
      params.push(type);
      conditions.push(`type = $${params.length}`);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ success: true, qrcodes: result.rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET single QR code ────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM qr_codes WHERE id = $1',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'QR code not found' });
    }
    res.json({ success: true, qrcode: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST save new QR code ─────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, type, data, design, image_url } = req.body;

    if (!type || !data) {
      return res.status(400).json({ error: 'Type and data are required' });
    }

    const result = await pool.query(
      `INSERT INTO qr_codes (name, type, data, design, image_url)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        name      || 'Untitled QR Code',
        type,
        data,
        JSON.stringify(design || {}),
        image_url || null
      ]
    );

    res.json({ success: true, qrcode: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE QR code ────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM qr_codes WHERE id = $1 RETURNING *',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'QR code not found' });
    }
    res.json({ success: true, message: 'QR code deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PATCH increment scan count ────────────────────────────
router.patch('/:id/scan', async (req, res) => {
  try {
    const result = await pool.query(
      `UPDATE qr_codes
       SET scan_count = scan_count + 1, updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [req.params.id]
    );
    res.json({ success: true, qrcode: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PATCH update QR code name ─────────────────────────────
router.patch('/:id', async (req, res) => {
  try {
    const { name } = req.body;
    const result = await pool.query(
      `UPDATE qr_codes
       SET name = $1, updated_at = NOW()
       WHERE id = $2
       RETURNING *`,
      [name, req.params.id]
    );
    res.json({ success: true, qrcode: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;