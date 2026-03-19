import React, { useState } from 'react';
import BarcodePreview from './BarcodePreview';

const BARCODE_FORMATS = [
  { id: 'CODE128', label: 'Code 128',  desc: 'General purpose' },
  { id: 'EAN13',   label: 'EAN-13',    desc: 'Products' },
  { id: 'EAN8',    label: 'EAN-8',     desc: 'Small products' },
  { id: 'UPC',     label: 'UPC-A',     desc: 'US Products' },
  { id: 'CODE39',  label: 'Code 39',   desc: 'Industrial' },
  { id: 'ITF14',   label: 'ITF-14',    desc: 'Shipping' },
];

const cardStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '16px',
  padding: '24px'
};

const BarcodeGenerator = () => {
  const [format,  setFormat]  = useState('CODE128');
  const [value,   setValue]   = useState('');
  const [options, setOptions] = useState({
    lineColor:   '#000000',
    background:  '#ffffff',
    width:       2,
    height:      100,
    displayValue: true,
    fontSize:    16
  });

  const updateOption = (key, val) => {
    setOptions(prev => ({ ...prev, [key]: val }));
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

      {/* LEFT PANEL */}
      <div style={cardStyle}>
        <h3 style={{
          fontSize: '12px', fontWeight: '600',
          color: '#94a3b8', textTransform: 'uppercase',
          letterSpacing: '1px', marginBottom: '20px'
        }}>
          Barcode Settings
        </h3>

        {/* Format Selector */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '8px', display: 'block' }}>
            Barcode Format
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {BARCODE_FORMATS.map((fmt) => (
              <button
                key={fmt.id}
                onClick={() => { setFormat(fmt.id); setValue(''); }}
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  background: format === fmt.id
                    ? 'rgba(2,132,199,0.2)'
                    : 'rgba(255,255,255,0.05)',
                  outline: format === fmt.id
                    ? '1px solid #0284c7'
                    : '1px solid rgba(255,255,255,0.1)',
                  color: format === fmt.id ? 'white' : '#94a3b8'
                }}
              >
                <div style={{ fontSize: '13px', fontWeight: '600' }}>{fmt.label}</div>
                <div style={{ fontSize: '11px', opacity: 0.6 }}>{fmt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Barcode Value Input */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '8px', display: 'block' }}>
            Barcode Value
          </label>
          <input
            type="text"
            placeholder={
              format === 'EAN13'  ? '12 digits e.g. 590123412345' :
              format === 'EAN8'   ? '7 digits e.g. 9638507' :
              format === 'UPC'    ? '11 digits e.g. 03600024145' :
              format === 'ITF14'  ? '13 digits e.g. 0614141000418' :
              'Enter barcode value...'
            }
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              padding: '12px 16px',
              color: 'white',
              fontSize: '14px',
              outline: 'none',
              boxSizing: 'border-box'
            }}
          />
        </div>

        {/* Colors */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
          <div>
            <label style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px', display: 'block' }}>
              Bar Color
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="color"
                value={options.lineColor}
                onChange={(e) => updateOption('lineColor', e.target.value)}
                style={{ width: '40px', height: '40px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace' }}>
                {options.lineColor}
              </span>
            </div>
          </div>
          <div>
            <label style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px', display: 'block' }}>
              Background
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="color"
                value={options.background}
                onChange={(e) => updateOption('background', e.target.value)}
                style={{ width: '40px', height: '40px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace' }}>
                {options.background}
              </span>
            </div>
          </div>
        </div>

        {/* Bar Width */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px', display: 'block' }}>
            Bar Width: {options.width}px
          </label>
          <input
            type="range" min="1" max="4" step="0.5"
            value={options.width}
            onChange={(e) => updateOption('width', parseFloat(e.target.value))}
            style={{ width: '100%', accentColor: '#0284c7' }}
          />
        </div>

        {/* Bar Height */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', color: '#94a3b8', marginBottom: '8px', display: 'block' }}>
            Bar Height: {options.height}px
          </label>
          <input
            type="range" min="50" max="200"
            value={options.height}
            onChange={(e) => updateOption('height', parseInt(e.target.value))}
            style={{ width: '100%', accentColor: '#0284c7' }}
          />
        </div>

        {/* Show Text Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            id="showText"
            checked={options.displayValue}
            onChange={(e) => updateOption('displayValue', e.target.checked)}
            style={{ width: '16px', height: '16px', accentColor: '#0284c7' }}
          />
          <label htmlFor="showText" style={{ fontSize: '13px', color: '#cbd5e1', cursor: 'pointer' }}>
            Show value text below barcode
          </label>
        </div>

      </div>

      {/* RIGHT PANEL */}
      <div style={cardStyle}>
        <p style={{
          fontSize: '12px', fontWeight: '600',
          color: '#94a3b8', textTransform: 'uppercase',
          letterSpacing: '1px', marginBottom: '24px'
        }}>
          Live Preview
        </p>

        <BarcodePreview
          value={value}
          format={format}
          options={options}
        />
      </div>

    </div>
  );
};

export default BarcodeGenerator;