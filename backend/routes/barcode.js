const express = require('express');
const router  = express.Router();

// POST /api/barcode/generate
router.post('/generate', (req, res) => {
  try {
    const { data, format, options } = req.body;

    if (!data) {
      return res.status(400).json({ error: 'Barcode data is required' });
    }

    const supportedFormats = [
      'CODE128', 'EAN13', 'EAN8', 'UPC', 'CODE39',
      'ITF14', 'MSI', 'pharmacode'
    ];

    const selectedFormat = supportedFormats.includes(format)
      ? format
      : 'CODE128';

    res.json({
      success: true,
      barcodeConfig: {
        data:    data,
        format:  selectedFormat,
        options: options || {}
      },
      message: 'Barcode config ready for rendering'
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/barcode/formats
router.get('/formats', (req, res) => {
  res.json({
    formats: [
      { id: 'CODE128',    label: 'Code 128 (General purpose)' },
      { id: 'EAN13',      label: 'EAN-13 (Products)'          },
      { id: 'EAN8',       label: 'EAN-8 (Small products)'     },
      { id: 'UPC',        label: 'UPC-A (US Products)'        },
      { id: 'CODE39',     label: 'Code 39 (Industrial)'       },
      { id: 'ITF14',      label: 'ITF-14 (Shipping)'          }
    ]
  });
});

module.exports = router;
