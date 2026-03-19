import React, { useState } from 'react';
import QRWizard         from '../components/QRGenerator/QRWizard';
import BarcodeGenerator from '../components/BarcodeGenerator/BarcodeGenerator';

const Home = () => {
  const [activeTab, setActiveTab] = useState('qr');

  return (
    <div style={{ minHeight: '100vh' }}>
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>

        {/* ── Hero ── */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>

          {/* Top Badge */}
          <div style={{
            display:      'inline-block',
            background:   'rgba(2,132,199,0.15)',
            border:       '1px solid rgba(2,132,199,0.3)',
            color:        '#38bdf8',
            fontSize:     '13px',
            fontWeight:   '600',
            padding:      '6px 16px',
            borderRadius: '999px',
            marginBottom: '20px'
          }}>
            🚀 Free forever — No signup required
          </div>

          {/* Title */}
          <h1 style={{
            fontSize:     'clamp(32px, 5vw, 52px)',
            fontWeight:   '800',
            color:        'white',
            marginBottom: '16px',
            lineHeight:   '1.2'
          }}>
            Generate QR Codes &{' '}
            <span style={{
              background:           'linear-gradient(135deg, #38bdf8, #0284c7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent'
            }}>
              Barcodes Free
            </span>
          </h1>

          {/* Subtitle */}
          <p style={{
            color:      '#94a3b8',
            fontSize:   '18px',
            maxWidth:   '600px',
            margin:     '0 auto',
            lineHeight: '1.6'
          }}>
            Create, customize and download QR codes and barcodes instantly.
            No signup, no limits, no watermarks.
          </p>

          {/* Stats */}
          <div style={{
            display:        'flex',
            justifyContent: 'center',
            gap:            '48px',
            marginTop:      '32px',
            flexWrap:       'wrap'
          }}>
            {[
              { value: '6+',   label: 'QR Types'       },
              { value: '6+',   label: 'Barcode Formats' },
              { value: '4',    label: 'Export Formats'  },
              { value: '100%', label: 'Free Forever'    }
            ].map((stat) => (
              <div key={stat.label} style={{ textAlign: 'center' }}>
                <div style={{
                  fontSize:   '28px',
                  fontWeight: '800',
                  color:      '#38bdf8'
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize:  '13px',
                  color:     '#64748b',
                  marginTop: '4px'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Tab Switcher ── */}
        <div style={{
          display:        'flex',
          gap:            '8px',
          marginBottom:   '32px',
          justifyContent: 'center',
          background:     'rgba(255,255,255,0.03)',
          border:         '1px solid rgba(255,255,255,0.08)',
          borderRadius:   '16px',
          padding:        '6px',
          maxWidth:       '420px',
          margin:         '0 auto 32px'
        }}>
          {[
            { id: 'qr',      label: '🔲 QR Code Generator' },
            { id: 'barcode', label: '📊 Barcode Generator'  }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex:         1,
                padding:      '12px 20px',
                borderRadius: '12px',
                border:       'none',
                cursor:       'pointer',
                fontWeight:   '600',
                fontSize:     '14px',
                transition:   'all 0.2s',
                background:   activeTab === tab.id
                  ? 'linear-gradient(135deg, #0284c7, #0ea5e9)'
                  : 'transparent',
                color:        activeTab === tab.id ? 'white' : '#64748b',
                boxShadow:    activeTab === tab.id
                  ? '0 4px 15px rgba(2,132,199,0.3)'
                  : 'none'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ── Content ── */}
        {activeTab === 'qr'
          ? <QRWizard />
          : <BarcodeGenerator />
        }

        {/* ── Features Section ── */}
        <div style={{ marginTop: '80px' }}>
          <h2 style={{
            textAlign:    'center',
            color:        'white',
            fontSize:     '28px',
            fontWeight:   '700',
            marginBottom: '8px'
          }}>
            Everything you need
          </h2>
          <p style={{
            textAlign:    'center',
            color:        '#64748b',
            fontSize:     '15px',
            marginBottom: '40px'
          }}>
            Professional QR code tools — completely free
          </p>

          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap:                 '16px'
          }}>
            {[
              {
                emoji: '⚡',
                title: 'Instant Generation',
                desc:  'QR codes generated in real-time as you type'
              },
              {
                emoji: '🎨',
                title: 'Full Customization',
                desc:  'Colors, styles, sizes and logo support'
              },
              {
                emoji: '📥',
                title: 'Multiple Formats',
                desc:  'Download as PNG, SVG, JPEG or PDF'
              },
              {
                emoji: '📱',
                title: 'Mobile Friendly',
                desc:  'Works perfectly on all screen sizes'
              },
              {
                emoji: '🔒',
                title: 'No Login Required',
                desc:  'Use all features without creating an account'
              },
              {
                emoji: '♾️',
                title: 'Unlimited Usage',
                desc:  'Generate as many QR codes as you need'
              },
              {
                emoji: '💾',
                title: 'Save QR Codes',
                desc:  'Save and manage all your QR codes'
              },
              {
                emoji: '📊',
                title: 'Scan Tracking',
                desc:  'Track how many times your QR codes are scanned'
              }
            ].map((feature) => (
              <div
                key={feature.title}
                style={{
                  background:   'rgba(255,255,255,0.03)',
                  border:       '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '16px',
                  padding:      '24px',
                  textAlign:    'center',
                  transition:   'all 0.2s'
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>
                  {feature.emoji}
                </div>
                <div style={{
                  color:        'white',
                  fontWeight:   '600',
                  fontSize:     '15px',
                  marginBottom: '8px'
                }}>
                  {feature.title}
                </div>
                <div style={{
                  color:      '#64748b',
                  fontSize:   '13px',
                  lineHeight: '1.5'
                }}>
                  {feature.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── How It Works ── */}
        <div style={{ marginTop: '80px', textAlign: 'center' }}>
          <h2 style={{
            color:        'white',
            fontSize:     '28px',
            fontWeight:   '700',
            marginBottom: '8px'
          }}>
            How it works
          </h2>
          <p style={{
            color:        '#64748b',
            fontSize:     '15px',
            marginBottom: '40px'
          }}>
            Create your QR code in 3 simple steps
          </p>

          <div style={{
            display:             'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap:                 '24px'
          }}>
            {[
              {
                step:  '1',
                emoji: '🎯',
                title: 'Choose Type',
                desc:  'Select URL, Text, WiFi, Contact, PDF or Image'
              },
              {
                step:  '2',
                emoji: '✏️',
                title: 'Add Content',
                desc:  'Enter your data or upload your file'
              },
              {
                step:  '3',
                emoji: '🎨',
                title: 'Customize & Download',
                desc:  'Style your QR code and download in any format'
              }
            ].map((item) => (
              <div key={item.step} style={{
                background:   'rgba(255,255,255,0.03)',
                border:       '1px solid rgba(255,255,255,0.08)',
                borderRadius: '20px',
                padding:      '32px 24px',
                position:     'relative'
              }}>
                <div style={{
                  width:          '40px',
                  height:         '40px',
                  background:     'linear-gradient(135deg, #0284c7, #0ea5e9)',
                  borderRadius:   '50%',
                  display:        'flex',
                  alignItems:     'center',
                  justifyContent: 'center',
                  fontWeight:     '800',
                  fontSize:       '16px',
                  color:          'white',
                  margin:         '0 auto 16px',
                  boxShadow:      '0 4px 15px rgba(2,132,199,0.4)'
                }}>
                  {item.step}
                </div>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>
                  {item.emoji}
                </div>
                <div style={{
                  color:        'white',
                  fontWeight:   '700',
                  fontSize:     '16px',
                  marginBottom: '8px'
                }}>
                  {item.title}
                </div>
                <div style={{ color: '#64748b', fontSize: '14px', lineHeight: '1.5' }}>
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>

      {/* ── Footer ── */}
      <footer style={{
        borderTop:  '1px solid rgba(255,255,255,0.06)',
        marginTop:  '80px',
        padding:    '40px 24px',
        textAlign:  'center'
      }}>
        <div style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'center',
          gap:            '10px',
          marginBottom:   '16px'
        }}>
          <div style={{
            width:          '32px',
            height:         '32px',
            background:     'linear-gradient(135deg, #0284c7, #0ea5e9)',
            borderRadius:   '8px',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontWeight:     '800',
            color:          'white',
            fontSize:       '16px'
          }}>Q</div>
          <span style={{ fontSize: '18px', fontWeight: '800', color: 'white' }}>
            QR<span style={{ color: '#38bdf8' }}>Studio</span>
          </span>
        </div>
        <p style={{ color: '#475569', fontSize: '14px', marginBottom: '8px' }}>
          Free forever. No login. No limits. No watermarks.
        </p>
        <p style={{ color: '#334155', fontSize: '13px' }}>
          Built with React + Node.js + Neon Database
        </p>
      </footer>

    </div>
  );
};

export default Home;