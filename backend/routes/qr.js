const express = require('express');
const router  = express.Router();

// POST /api/qr/generate
// Accepts QR config from frontend, returns confirmation
router.post('/generate', (req, res) => {
  try {
    const {
      type,       // url | text | wifi | contact | pdf | image
      data,       // the actual content string
      options     // customization: color, size, etc.
    } = req.body;

    if (!data) {
      return res.status(400).json({ error: 'QR data is required' });
    }

    // We return the config back — actual QR rendering
    // happens on the frontend using qr-code-styling library
    res.json({
      success: true,
      qrConfig: {
        type:    type    || 'url',
        data:    data,
        options: options || {}
      },
      message: 'QR config ready for rendering'
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/qr/types
// Returns supported QR types
router.get('/types', (req, res) => {
  res.json({
    types: [
      { id: 'url',     label: 'URL / Link',       icon: 'link' },
      { id: 'text',    label: 'Plain Text',        icon: 'text' },
      { id: 'wifi',    label: 'WiFi Credentials',  icon: 'wifi' },
      { id: 'contact', label: 'Contact (vCard)',    icon: 'user' },
      { id: 'pdf',     label: 'PDF File',           icon: 'file' },
      { id: 'image',   label: 'Image',              icon: 'image' }
    ]
  });
});

module.exports = router;
