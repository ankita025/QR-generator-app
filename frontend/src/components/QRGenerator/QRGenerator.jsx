import React, { useState } from 'react';
import QRTypeSelector from './QRTypeSelector';
import QRInputForm from './QRInputForm';
import QRPreview from './QRPreview';
import CustomizationPanel from '../Customization/CustomizationPanel';
import { formatQRData, validateQRInput } from '../../utils/qrHelpers';

const DEFAULT_OPTIONS = {
  fgColor:    '#000000',
  bgColor:    '#ffffff',
  size:       280,
  errorLevel: 'M'
};

const cardStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '16px',
  padding: '24px'
};

const QRGenerator = () => {
  const [qrType,      setQrType]      = useState('url');
  const [formData,    setFormData]    = useState({});
  const [options,     setOptions]     = useState(DEFAULT_OPTIONS);
  const [activePanel, setActivePanel] = useState('input');

  const qrData = validateQRInput(qrType, formData)
    ? formatQRData(qrType, formData)
    : '';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>

      {/* LEFT PANEL */}
      <div style={cardStyle}>

        {/* Toggle */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {['input', 'customize'].map((panel) => (
            <button
              key={panel}
              onClick={() => setActivePanel(panel)}
              style={{
                flex: 1, padding: '10px',
                borderRadius: '10px',
                border: 'none', cursor: 'pointer',
                fontWeight: '600', fontSize: '14px',
                background: activePanel === panel ? '#0284c7' : 'rgba(255,255,255,0.05)',
                color: activePanel === panel ? 'white' : '#94a3b8'
              }}
            >
              {panel === 'input' ? '✏️ Content' : '🎨 Customize'}
            </button>
          ))}
        </div>

        {activePanel === 'input' ? (
          <>
            <QRTypeSelector
              activeType={qrType}
              onTypeChange={(type) => { setQrType(type); setFormData({}); }}
            />
            <QRInputForm
              qrType={qrType}
              formData={formData}
              onFormChange={setFormData}
            />
          </>
        ) : (
          <CustomizationPanel
            options={options}
            onOptionsChange={setOptions}
          />
        )}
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
        <QRPreview qrData={qrData} options={options} />
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          {qrData ? (
            <span style={{ fontSize: '12px', color: '#4ade80' }}>
              ✅ QR Code ready — customize or download above
            </span>
          ) : (
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Fill in the Content tab to generate your QR code
            </span>
          )}
        </div>
      </div>

    </div>
  );
};

export default QRGenerator;