const express = require('express');
const cors    = require('cors');
const path    = require('path');
const dotenv  = require('dotenv');
const { initDB } = require('./db');

dotenv.config();

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Init Database ────────────────────────────────────────
initDB();

// ─── Middleware ───────────────────────────────────────────
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json({ limit: '100mb' }));
app.use(express.urlencoded({ extended: true, limit: '100mb' }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ─── Routes ───────────────────────────────────────────────
const qrRoutes      = require('./routes/qr');
const barcodeRoutes = require('./routes/barcode');
const uploadRoutes  = require('./routes/upload');
const qrCodesRoutes = require('./routes/qrcodes');

app.use('/api/qr',       qrRoutes);
app.use('/api/barcode',  barcodeRoutes);
app.use('/api/upload',   uploadRoutes);
app.use('/api/qrcodes',  qrCodesRoutes);

// ─── Health Check ─────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({
    status:    'OK',
    message:   'QR Generator API is running',
    timestamp: new Date().toISOString()
  });
});

// ─── 404 Handler ──────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ─── Global Error Handler ─────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Server Error:', err.message);
  res.status(500).json({
    error:   'Internal Server Error',
    message: err.message
  });
});

// ─── Start Server ─────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});