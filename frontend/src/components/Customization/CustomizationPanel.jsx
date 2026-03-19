import React, { useState } from 'react';

const Section = ({ title, icon, desc, children }) => {
  const [open, setOpen] = useState(true);
  return (
    <div style={{
      border:       '1px solid rgba(255,255,255,0.08)',
      borderRadius: '16px',
      overflow:     'hidden',
      marginBottom: '12px'
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width:          '100%',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '16px 20px',
          background:     'rgba(255,255,255,0.03)',
          border:         'none',
          cursor:         'pointer',
          color:          'white'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '20px' }}>{icon}</span>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: '700', fontSize: '15px' }}>{title}</div>
            {desc && (
              <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                {desc}
              </div>
            )}
          </div>
        </div>
        <span style={{ color: '#64748b', fontSize: '18px' }}>
          {open ? '∧' : '∨'}
        </span>
      </button>
      {open && (
        <div style={{ padding: '20px', background: 'rgba(255,255,255,0.01)' }}>
          {children}
        </div>
      )}
    </div>
  );
};

// ── SVG Previews for Dot Patterns ──────────────────────────
const DotPatternPreview = ({ type, selected, onClick }) => {
  const size = 54;
  const color = selected ? '#0284c7' : '#334155';
  const bg    = selected ? 'rgba(2,132,199,0.15)' : 'rgba(255,255,255,0.03)';

  const renderDots = () => {
    const positions = [
      [8,8],[20,8],[32,8],[8,20],[20,20],[32,20],[8,32],[20,32],[32,32]
    ];

    return positions.map(([x, y], i) => {
      if (type === 'square') {
        return <rect key={i} x={x} y={y} width="9" height="9" fill={color} />;
      }
      if (type === 'dots') {
        return <circle key={i} cx={x+4} cy={y+4} r="4" fill={color} />;
      }
      if (type === 'rounded') {
        return <rect key={i} x={x} y={y} width="9" height="9" rx="3" fill={color} />;
      }
      if (type === 'extra-rounded') {
        return <rect key={i} x={x} y={y} width="9" height="9" rx="4.5" fill={color} />;
      }
      if (type === 'classy') {
        return (
          <g key={i}>
            <rect x={x} y={y} width="9" height="9" fill={color} />
            <rect x={x+2} y={y+2} width="5" height="5" fill="rgba(255,255,255,0.3)" />
          </g>
        );
      }
      if (type === 'classy-rounded') {
        return (
          <g key={i}>
            <rect x={x} y={y} width="9" height="9" rx="3" fill={color} />
            <rect x={x+2} y={y+2} width="5" height="5" rx="2" fill="rgba(255,255,255,0.3)" />
          </g>
        );
      }
      return null;
    });
  };

  return (
    <button
      onClick={onClick}
      style={{
        padding:      '8px',
        borderRadius: '12px',
        border:       selected
          ? '2px solid #0284c7'
          : '2px solid rgba(255,255,255,0.08)',
        background:   bg,
        cursor:       'pointer',
        display:      'flex',
        flexDirection:'column',
        alignItems:   'center',
        gap:          '6px',
        transition:   'all 0.15s'
      }}
    >
      <svg width={size} height={size} viewBox="0 0 48 48">
        {/* Corner squares */}
        <rect x="2"  y="2"  width="14" height="14" rx="2" fill={color} />
        <rect x="4"  y="4"  width="10" height="10" rx="1" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
        <rect x="32" y="2"  width="14" height="14" rx="2" fill={color} />
        <rect x="34" y="4"  width="10" height="10" rx="1" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
        <rect x="2"  y="32" width="14" height="14" rx="2" fill={color} />
        <rect x="4"  y="34" width="10" height="10" rx="1" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
        {renderDots()}
      </svg>
      <span style={{
        fontSize:   '10px',
        fontWeight: '600',
        color:      selected ? '#38bdf8' : '#64748b'
      }}>
        {type === 'square'         ? 'Square'       :
         type === 'dots'           ? 'Dots'         :
         type === 'rounded'        ? 'Rounded'      :
         type === 'extra-rounded'  ? 'Extra Round'  :
         type === 'classy'         ? 'Classy'       :
         type === 'classy-rounded' ? 'Classy Round' : type}
      </span>
    </button>
  );
};

// ── SVG Previews for Corner Styles ─────────────────────────
const CornerPreview = ({ type, dotType, selected, onClick, label }) => {
  const color = selected ? '#0284c7' : '#334155';
  const bg    = selected ? 'rgba(2,132,199,0.15)' : 'rgba(255,255,255,0.03)';
  const size  = 50;

  const renderCorner = () => {
    if (type === 'square') {
      return (
        <g>
          <rect x="4" y="4" width="20" height="20" fill={color} />
          <rect x="7" y="7" width="14" height="14" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
          {dotType === 'dot'
            ? <circle cx="14" cy="14" r="5" fill={color} />
            : <rect x="9" y="9" width="10" height="10" fill={color} />
          }
        </g>
      );
    }
    if (type === 'extra-rounded') {
      return (
        <g>
          <rect x="4" y="4" width="20" height="20" rx="8" fill={color} />
          <rect x="7" y="7" width="14" height="14" rx="5" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
          {dotType === 'dot'
            ? <circle cx="14" cy="14" r="5" fill={color} />
            : <rect x="9" y="9" width="10" height="10" rx="2" fill={color} />
          }
        </g>
      );
    }
    if (type === 'dot') {
      return (
        <g>
          <circle cx="14" cy="14" r="10" fill={color} />
          <circle cx="14" cy="14" r="7" fill={bg === 'rgba(255,255,255,0.03)' ? '#1e293b' : 'rgba(2,132,199,0.05)'} />
          <circle cx="14" cy="14" r="4" fill={color} />
        </g>
      );
    }
  };

  return (
    <button
      onClick={onClick}
      style={{
        padding:       '8px',
        borderRadius:  '12px',
        border:        selected
          ? '2px solid #0284c7'
          : '2px solid rgba(255,255,255,0.08)',
        background:    bg,
        cursor:        'pointer',
        display:       'flex',
        flexDirection: 'column',
        alignItems:    'center',
        gap:           '6px',
        transition:    'all 0.15s'
      }}
    >
      <svg width={size} height={size} viewBox="0 0 28 28">
        {renderCorner()}
      </svg>
      <span style={{
        fontSize:   '10px',
        fontWeight: '600',
        color:      selected ? '#38bdf8' : '#64748b'
      }}>
        {label}
      </span>
    </button>
  );
};

// ── Frame Preview ───────────────────────────────────────────
const FramePreview = ({ frameId, selected, onClick, frameBg, frameColor, frameLabel }) => {
  const isSelected = selected;
  const bg = isSelected ? 'rgba(2,132,199,0.15)' : 'rgba(255,255,255,0.03)';
  const border = isSelected ? '2px solid #0284c7' : '2px solid rgba(255,255,255,0.08)';
  const qrColor = '#334155';

  const QRMini = () => (
    <svg width="36" height="36" viewBox="0 0 36 36">
      <rect x="0" y="0" width="36" height="36" fill="white" rx="2"/>
      <rect x="2"  y="2"  width="10" height="10" fill={qrColor} rx="1"/>
      <rect x="3"  y="3"  width="8"  height="8"  fill="white"   rx="1"/>
      <rect x="4"  y="4"  width="6"  height="6"  fill={qrColor} rx="0.5"/>
      <rect x="24" y="2"  width="10" height="10" fill={qrColor} rx="1"/>
      <rect x="25" y="3"  width="8"  height="8"  fill="white"   rx="1"/>
      <rect x="26" y="4"  width="6"  height="6"  fill={qrColor} rx="0.5"/>
      <rect x="2"  y="24" width="10" height="10" fill={qrColor} rx="1"/>
      <rect x="3"  y="25" width="8"  height="8"  fill="white"   rx="1"/>
      <rect x="4"  y="26" width="6"  height="6"  fill={qrColor} rx="0.5"/>
      {[14,20,26,14,20,26,14,20,26].map((x,i) => (
        <rect key={i} x={x} y={14 + Math.floor(i/3)*6}
          width="4" height="4" fill={qrColor} rx="1" opacity="0.7"/>
      ))}
    </svg>
  );

  if (frameId === 'none') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '6px', transition: 'all 0.15s'
      }}>
        <div style={{
          width: '44px', height: '44px',
          display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '28px'
        }}>⊘</div>
        <span style={{ fontSize: '10px', fontWeight: '600', color: isSelected ? '#38bdf8' : '#64748b' }}>
          No Frame
        </span>
      </button>
    );
  }

  if (frameId === 'simple') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '4px', transition: 'all 0.15s'
      }}>
        <div style={{
          border: `2px solid ${frameBg || '#0284c7'}`,
          borderRadius: '4px', padding: '2px'
        }}>
          <QRMini />
        </div>
        <span style={{ fontSize: '10px', fontWeight: '600', color: isSelected ? '#38bdf8' : '#64748b' }}>
          Simple
        </span>
      </button>
    );
  }

  if (frameId === 'rounded') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '4px', transition: 'all 0.15s'
      }}>
        <div style={{
          border: `2px solid ${frameBg || '#0284c7'}`,
          borderRadius: '10px', padding: '2px'
        }}>
          <QRMini />
        </div>
        <span style={{ fontSize: '10px', fontWeight: '600', color: isSelected ? '#38bdf8' : '#64748b' }}>
          Rounded
        </span>
      </button>
    );
  }

  if (frameId === 'banner-bottom') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '4px', transition: 'all 0.15s'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <QRMini />
          <div style={{
            background:    frameBg    || '#0284c7',
            color:         frameColor || '#ffffff',
            fontSize:      '7px',
            fontWeight:    '700',
            padding:       '2px 8px',
            borderRadius:  '0 0 4px 4px',
            width:         '100%',
            textAlign:     'center',
            letterSpacing: '0.5px'
          }}>
            {frameLabel || 'SCAN ME'}
          </div>
        </div>
        <span style={{ fontSize: '10px', fontWeight: '600', color: isSelected ? '#38bdf8' : '#64748b' }}>
          Banner Bot
        </span>
      </button>
    );
  }

  if (frameId === 'banner-top') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '4px', transition: 'all 0.15s'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div style={{
            background:    frameBg    || '#0284c7',
            color:         frameColor || '#ffffff',
            fontSize:      '7px',
            fontWeight:    '700',
            padding:       '2px 8px',
            borderRadius:  '4px 4px 0 0',
            width:         '100%',
            textAlign:     'center',
            letterSpacing: '0.5px'
          }}>
            {frameLabel || 'SCAN ME'}
          </div>
          <QRMini />
        </div>
        <span style={{ fontSize: '10px', fontWeight: '600', color: isSelected ? '#38bdf8' : '#64748b' }}>
          Banner Top
        </span>
      </button>
    );
  }

  if (frameId === 'speech') {
    return (
      <button onClick={onClick} style={{
        padding: '8px', borderRadius: '12px',
        border, background: bg, cursor: 'pointer',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: '4px', transition: 'all 0.15s'
      }}>
        <div style={{ position: 'relative' }}>
          <div style={{
            background:   frameBg    || '#0284c7',
            borderRadius: '8px',
            padding:      '3px'
          }}>
            <QRMini />
          </div>
          <div style={{
            position:    'absolute',
            bottom:      '-6px',
            left:        '50%',
            transform:   'translateX(-50%)',
            width:       '0',
            height:      '0',
            borderLeft:  '6px solid transparent',
            borderRight: '6px solid transparent',
            borderTop:   `6px solid ${frameBg || '#0284c7'}`
          }} />
        </div>
        <span style={{ fontSize: '10px', fontWeight: '600', marginTop: '8px', color: isSelected ? '#38bdf8' : '#64748b' }}>
          Speech
        </span>
      </button>
    );
  }

  return null;
};

// ── Color Picker ────────────────────────────────────────────
const ColorPicker = ({ label, value, onChange }) => (
  <div>
    <label style={{
      fontSize: '12px', color: '#94a3b8',
      marginBottom: '8px', display: 'block', fontWeight: '600'
    }}>
      {label}
    </label>
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{
        position: 'relative', width: '44px', height: '44px',
        borderRadius: '10px', overflow: 'hidden',
        border: '2px solid rgba(255,255,255,0.15)', cursor: 'pointer'
      }}>
        <input
          type="color" value={value}
          onChange={(e) => onChange(e.target.value)}
          style={{
            position: 'absolute', top: '-4px', left: '-4px',
            width: '56px', height: '56px',
            border: 'none', cursor: 'pointer', padding: 0
          }}
        />
      </div>
      <input
        type="text" value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          background:   'rgba(255,255,255,0.05)',
          border:       '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
          padding:      '8px 12px',
          color:        'white',
          fontSize:     '13px',
          fontFamily:   'monospace',
          width:        '100px',
          outline:      'none'
        }}
      />
    </div>
  </div>
);

// ── Toggle Switch ───────────────────────────────────────────
const Toggle = ({ checked, onChange, label }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '10px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: '10px', padding: '12px',
    marginBottom: '12px'
  }}>
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: '44px', height: '24px', borderRadius: '999px',
        background: checked ? '#0284c7' : 'rgba(255,255,255,0.1)',
        position: 'relative', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0
      }}
    >
      <div style={{
        position: 'absolute', top: '2px',
        left: checked ? '22px' : '2px',
        width: '20px', height: '20px', borderRadius: '50%',
        background: 'white', transition: 'all 0.2s',
        boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }} />
    </div>
    <label style={{
      color: 'white', fontSize: '13px',
      fontWeight: '600', cursor: 'pointer'
    }} onClick={() => onChange(!checked)}>
      {label}
    </label>
  </div>
);

// ── Main Component ──────────────────────────────────────────
const CustomizationPanel = ({ options, onOptionsChange }) => {
  const update = (key, value) => {
    onOptionsChange({ ...options, [key]: value });
  };

  const FRAME_IDS = ['none', 'simple', 'rounded', 'banner-bottom', 'banner-top', 'speech'];
  const DOT_TYPES = ['square', 'rounded', 'extra-rounded', 'classy', 'classy-rounded', 'dots'];

  return (
    <div>

      {/* ── FRAME SECTION ── */}
      <Section title="Frame" icon="🖼️" desc="Make your QR Code stand out, inspiring more scans">

        <label style={{
          fontSize: '12px', color: '#94a3b8',
          marginBottom: '12px', display: 'block', fontWeight: '600'
        }}>
          Frame style
        </label>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '8px',
          marginBottom:        '16px'
        }}>
          {FRAME_IDS.map((frameId) => (
            <FramePreview
              key={frameId}
              frameId={frameId}
              selected={options.frameStyle === frameId || (!options.frameStyle && frameId === 'none')}
              onClick={() => update('frameStyle', frameId)}
              frameBg={options.frameBg}
              frameColor={options.frameColor}
              frameLabel={options.frameLabel}
            />
          ))}
        </div>

        {options.frameStyle && options.frameStyle !== 'none' && (
          <>
            <label style={{
              fontSize: '12px', color: '#94a3b8',
              marginBottom: '8px', display: 'block', fontWeight: '600'
            }}>
              Frame label text
            </label>
            <input
              type="text"
              placeholder="Scan Me"
              value={options.frameLabel || 'Scan Me'}
              onChange={(e) => update('frameLabel', e.target.value)}
              style={{
                width:        '100%',
                background:   'rgba(255,255,255,0.05)',
                border:       '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                padding:      '10px 14px',
                color:        'white',
                fontSize:     '14px',
                outline:      'none',
                boxSizing:    'border-box',
                marginBottom: '16px'
              }}
            />
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'
            }}>
              <ColorPicker
                label="Frame background"
                value={options.frameBg || '#0284c7'}
                onChange={(val) => update('frameBg', val)}
              />
              <ColorPicker
                label="Text color"
                value={options.frameColor || '#ffffff'}
                onChange={(val) => update('frameColor', val)}
              />
            </div>
          </>
        )}
      </Section>

      {/* ── PATTERN SECTION ── */}
      <Section title="QR Code Pattern" icon="🔵" desc="Choose a pattern for your QR code and select colors">

        <label style={{
          fontSize: '12px', color: '#94a3b8',
          marginBottom: '12px', display: 'block', fontWeight: '600'
        }}>
          Pattern style
        </label>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '8px',
          marginBottom:        '20px'
        }}>
          {DOT_TYPES.map((dotType) => (
            <DotPatternPreview
              key={dotType}
              type={dotType}
              selected={options.dotStyle === dotType}
              onClick={() => update('dotStyle', dotType)}
            />
          ))}
        </div>

        {/* Gradient Toggle */}
        <Toggle
          checked={options.useGradient || false}
          onChange={(val) => update('useGradient', val)}
          label="Use a gradient pattern color"
        />

        {/* Colors */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px',
          marginBottom: '16px'
        }}>
          {options.useGradient ? (
            <>
              <ColorPicker
                label="Gradient from"
                value={options.gradientFrom || '#000000'}
                onChange={(val) => update('gradientFrom', val)}
              />
              <ColorPicker
                label="Gradient to"
                value={options.gradientTo || '#0284c7'}
                onChange={(val) => update('gradientTo', val)}
              />
            </>
          ) : (
            <ColorPicker
              label="Pattern color"
              value={options.fgColor || '#000000'}
              onChange={(val) => update('fgColor', val)}
            />
          )}
        </div>

        {/* Background */}
        <Toggle
          checked={options.transparentBg || false}
          onChange={(val) => update('transparentBg', val)}
          label="Transparent background"
        />

        {!options.transparentBg && (
          <ColorPicker
            label="Background color"
            value={options.bgColor || '#ffffff'}
            onChange={(val) => update('bgColor', val)}
          />
        )}

        {/* Warning */}
        <div style={{
          marginTop:    '16px',
          background:   'rgba(251,191,36,0.08)',
          border:       '1px solid rgba(251,191,36,0.2)',
          borderRadius: '10px',
          padding:      '10px 14px',
          display:      'flex',
          gap:          '8px',
          alignItems:   'flex-start'
        }}>
          <span style={{ fontSize: '14px', flexShrink: 0 }}>⚠️</span>
          <p style={{ color: '#fbbf24', fontSize: '11px', lineHeight: '1.5', margin: 0 }}>
            For optimal QR code reading results, we recommend using high-contrast colors.
          </p>
        </div>
      </Section>

      {/* ── CORNERS SECTION ── */}
      <Section title="QR Code Corners" icon="⬛" desc="Select your QR code's corner style">

        <label style={{
          fontSize: '12px', color: '#94a3b8',
          marginBottom: '12px', display: 'block', fontWeight: '600'
        }}>
          Frame around corner data style
        </label>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '8px',
          marginBottom:        '20px'
        }}>
          {[
            { type: 'square',        dotType: 'square', label: 'Square'     },
            { type: 'extra-rounded', dotType: 'dot',    label: 'Rounded'    },
            { type: 'dot',           dotType: 'dot',    label: 'Dot'        },
          ].map((item) => (
            <CornerPreview
              key={item.type}
              type={item.type}
              dotType={item.dotType}
              selected={options.cornerStyle === item.type}
              onClick={() => update('cornerStyle', item.type)}
              label={item.label}
            />
          ))}
        </div>

        <label style={{
          fontSize: '12px', color: '#94a3b8',
          marginBottom: '12px', display: 'block', fontWeight: '600'
        }}>
          Corner dots type
        </label>

        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap:                 '8px',
          marginBottom:        '20px'
        }}>
          {[
            { type: 'extra-rounded', dotType: 'dot',    label: 'Dot'    },
            { type: 'extra-rounded', dotType: 'square', label: 'Square' },
          ].map((item, i) => (
            <CornerPreview
              key={i}
              type={item.type}
              dotType={item.dotType}
              selected={options.cornerDotStyle === item.dotType}
              onClick={() => update('cornerDotStyle', item.dotType)}
              label={item.label}
            />
          ))}
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px'
        }}>
          <ColorPicker
            label="Corner frame color"
            value={options.cornerColor || '#000000'}
            onChange={(val) => update('cornerColor', val)}
          />
          <ColorPicker
            label="Corner dots color"
            value={options.cornerDotColor || '#000000'}
            onChange={(val) => update('cornerDotColor', val)}
          />
        </div>
      </Section>

      {/* ── LOGO SECTION ── */}
      <Section title="Add Logo" icon="🖼️" desc="Make your QR code unique by adding your logo">

        <label style={{
          fontSize: '12px', color: '#94a3b8',
          marginBottom: '10px', display: 'block', fontWeight: '600'
        }}>
          Upload your logo (Maximum size: 1 MB)
        </label>

        <div
          onClick={() => document.getElementById('logoUpload').click()}
          style={{
            border:       '2px dashed rgba(255,255,255,0.15)',
            borderRadius: '14px',
            padding:      '28px',
            textAlign:    'center',
            cursor:       'pointer',
            background:   options.logo
              ? 'rgba(74,222,128,0.05)'
              : 'rgba(255,255,255,0.02)',
            transition:   'all 0.2s'
          }}
        >
          {options.logo ? (
            <>
              <img src={options.logo} alt="logo" style={{
                width: '72px', height: '72px',
                objectFit: 'contain', marginBottom: '8px', borderRadius: '8px'
              }} />
              <div style={{ color: '#4ade80', fontSize: '13px', fontWeight: '600' }}>
                Logo uploaded ✅
              </div>
              <div style={{ color: '#64748b', fontSize: '11px', marginTop: '4px' }}>
                Click to change
              </div>
            </>
          ) : (
            <>
              <div style={{
                width:          '56px',
                height:         '56px',
                border:         '2px dashed rgba(255,255,255,0.2)',
                borderRadius:   '12px',
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
                margin:         '0 auto 12px',
                fontSize:       '24px'
              }}>
                🖼️
              </div>
              <div style={{ color: '#cbd5e1', fontWeight: '600', fontSize: '14px' }}>
                Click to upload logo
              </div>
              <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
                PNG, JPG, SVG — Max 1MB
              </div>
            </>
          )}
        </div>

        <input
          id="logoUpload" type="file" accept="image/*"
          style={{ display: 'none' }}
          onChange={(e) => {
            const file = e.target.files[0];
            if (!file) return;
            if (file.size > 1024 * 1024) {
              alert('File too large! Maximum size is 1MB');
              return;
            }
            const reader = new FileReader();
            reader.onload = (ev) => update('logo', ev.target.result);
            reader.readAsDataURL(file);
          }}
        />

        {options.logo && (
          <button
            onClick={() => update('logo', '')}
            style={{
              marginTop:    '12px',
              width:        '100%',
              padding:      '10px',
              borderRadius: '10px',
              border:       '1px solid rgba(239,68,68,0.3)',
              background:   'rgba(239,68,68,0.08)',
              color:        '#f87171',
              fontSize:     '13px',
              fontWeight:   '600',
              cursor:       'pointer'
            }}
          >
            ✕ Remove Logo
          </button>
        )}
      </Section>

      {/* ── SIZE & QUALITY ── */}
      <Section title="Size & Quality" icon="⚙️" desc="Adjust size, margin and error correction">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          <div>
            <label style={{
              fontSize: '13px', color: '#94a3b8',
              marginBottom: '8px', display: 'block'
            }}>
              Size: <strong style={{ color: 'white' }}>{options.size || 300}px</strong>
            </label>
            <input type="range" min="150" max="500"
              value={options.size || 300}
              onChange={(e) => update('size', parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#0284c7' }}
            />
          </div>

          <div>
            <label style={{
              fontSize: '13px', color: '#94a3b8',
              marginBottom: '8px', display: 'block'
            }}>
              Margin: <strong style={{ color: 'white' }}>{options.margin || 2}</strong>
            </label>
            <input type="range" min="0" max="10"
              value={options.margin || 2}
              onChange={(e) => update('margin', parseInt(e.target.value))}
              style={{ width: '100%', accentColor: '#0284c7' }}
            />
          </div>

          <div>
            <label style={{
              fontSize: '13px', color: '#94a3b8',
              marginBottom: '10px', display: 'block'
            }}>
              Error Correction Level
            </label>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '8px'
            }}>
              {[
                { id: 'L', desc: 'Low',    info: '7%'  },
                { id: 'M', desc: 'Medium', info: '15%' },
                { id: 'Q', desc: 'High',   info: '25%' },
                { id: 'H', desc: 'Best',   info: '30%' }
              ].map((lvl) => (
                <button key={lvl.id}
                  onClick={() => update('errorLevel', lvl.id)}
                  style={{
                    padding:      '12px 6px',
                    borderRadius: '10px',
                    border:       options.errorLevel === lvl.id
                      ? '2px solid #0284c7'
                      : '2px solid rgba(255,255,255,0.06)',
                    background:   options.errorLevel === lvl.id
                      ? 'rgba(2,132,199,0.15)'
                      : 'rgba(255,255,255,0.03)',
                    color:        options.errorLevel === lvl.id ? 'white' : '#64748b',
                    fontSize:     '12px',
                    fontWeight:   '700',
                    cursor:       'pointer',
                    textAlign:    'center'
                  }}
                >
                  <div style={{ fontSize: '14px' }}>{lvl.id}</div>
                  <div style={{ fontSize: '10px', marginTop: '2px', opacity: 0.7 }}>
                    {lvl.desc}
                  </div>
                  <div style={{ fontSize: '9px', marginTop: '1px', opacity: 0.5 }}>
                    {lvl.info}
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>
      </Section>

    </div>
  );
};

export default CustomizationPanel;