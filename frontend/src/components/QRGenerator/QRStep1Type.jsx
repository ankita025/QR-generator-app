import React from 'react';

const QR_TYPES = [
  { id: 'url',     emoji: '🔗', label: 'URL',           desc: 'Link to any website'        },
  { id: 'text',    emoji: '📝', label: 'Text',          desc: 'Plain text message'          },
  { id: 'wifi',    emoji: '📶', label: 'WiFi',          desc: 'Share WiFi credentials'      },
  { id: 'contact', emoji: '👤', label: 'Contact',       desc: 'vCard contact info'           },
  { id: 'pdf',     emoji: '📄', label: 'PDF File',      desc: 'Link to a PDF document'      },
  { id: 'image',   emoji: '🖼️', label: 'Image',         desc: 'Link to an image'            },
];

const QRStep1Type = ({ qrType, onTypeChange, onNext }) => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{
        background:   'rgba(255,255,255,0.03)',
        border:       '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding:      '32px'
      }}>
        <h2 style={{
          color:        'white',
          fontSize:     '22px',
          fontWeight:   '700',
          marginBottom: '8px'
        }}>
          1. Select type of QR code
        </h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '28px' }}>
          Choose what your QR code will contain
        </p>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap:                 '12px',
          marginBottom:        '32px'
        }}>
          {QR_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => onTypeChange(type.id)}
              style={{
                padding:      '20px',
                borderRadius: '14px',
                border:       qrType === type.id
                  ? '2px solid #0284c7'
                  : '2px solid rgba(255,255,255,0.06)',
                background:   qrType === type.id
                  ? 'rgba(2,132,199,0.15)'
                  : 'rgba(255,255,255,0.03)',
                cursor:       'pointer',
                textAlign:    'left',
                transition:   'all 0.2s'
              }}
            >
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>
                {type.emoji}
              </div>
              <div style={{
                color:        qrType === type.id ? 'white' : '#cbd5e1',
                fontWeight:   '600',
                fontSize:     '15px',
                marginBottom: '4px'
              }}>
                {type.label}
              </div>
              <div style={{ color: '#64748b', fontSize: '12px' }}>
                {type.desc}
              </div>
              {qrType === type.id && (
                <div style={{
                  marginTop:    '10px',
                  color:        '#38bdf8',
                  fontSize:     '12px',
                  fontWeight:   '600'
                }}>
                  ✓ Selected
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Next Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button
            onClick={onNext}
            style={{
              padding:      '14px 40px',
              borderRadius: '12px',
              border:       'none',
              cursor:       'pointer',
              fontWeight:   '700',
              fontSize:     '15px',
              background:   'linear-gradient(135deg, #0284c7, #0ea5e9)',
              color:        'white',
              boxShadow:    '0 4px 20px rgba(2,132,199,0.4)'
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRStep1Type;