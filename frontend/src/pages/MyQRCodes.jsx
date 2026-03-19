import React, { useState, useEffect, useCallback } from 'react';
import { getAllQRCodes, deleteQRCode, updateQRCode } from '../services/api';
import QRCode from 'qrcode';

const MyQRCodes = () => {
  const [qrcodes,  setQrcodes]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState('');
  const [filter,   setFilter]   = useState('all');
  const [editId,   setEditId]   = useState(null);
  const [editName, setEditName] = useState('');
  const [qrImages, setQrImages] = useState({});

  const fetchQRCodes = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getAllQRCodes({
        search: search || undefined,
        type:   filter !== 'all' ? filter : undefined
      });
      setQrcodes(res.data.qrcodes);
    } catch (err) {
      console.error('Failed to fetch QR codes:', err);
    } finally {
      setLoading(false);
    }
  }, [search, filter]);

  useEffect(() => {
    fetchQRCodes();
  }, [fetchQRCodes]);

  // Generate QR images for preview
  useEffect(() => {
    const generateImages = async () => {
      const images = {};
      for (const qr of qrcodes) {
        try {
          const url = await QRCode.toDataURL(qr.data, {
            width: 120, margin: 1,
            color: {
              dark:  qr.design?.fgColor  || '#000000',
              light: qr.design?.bgColor  || '#ffffff'
            }
          });
          images[qr.id] = url;
        } catch (e) {
          images[qr.id] = '';
        }
      }
      setQrImages(images);
    };
    if (qrcodes.length > 0) generateImages();
  }, [qrcodes]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this QR code?')) return;
    try {
      await deleteQRCode(id);
      setQrcodes(prev => prev.filter(qr => qr.id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleRename = async (id) => {
    try {
      await updateQRCode(id, { name: editName });
      setQrcodes(prev => prev.map(qr =>
        qr.id === id ? { ...qr, name: editName } : qr
      ));
      setEditId(null);
    } catch (err) {
      console.error('Rename failed:', err);
    }
  };

  const handleDownload = async (qr) => {
    try {
      const url = await QRCode.toDataURL(qr.data, {
        width: 500, margin: 2,
        color: {
          dark:  qr.design?.fgColor || '#000000',
          light: qr.design?.bgColor || '#ffffff'
        }
      });
      const link    = document.createElement('a');
      link.href     = url;
      link.download = `${qr.name || 'qrcode'}.png`;
      link.click();
    } catch (err) {
      console.error('Download failed:', err);
    }
  };

  const QR_TYPES = ['all', 'url', 'text', 'wifi', 'contact', 'pdf', 'image'];

  const typeEmoji = (type) => ({
    url: '🔗', text: '📝', wifi: '📶',
    contact: '👤', pdf: '📄', image: '🖼️'
  }[type] || '🔲');

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  };

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px', maxWidth: '1280px', margin: '0 auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ color: 'white', fontSize: '28px', fontWeight: '800', marginBottom: '4px' }}>
            My QR Codes
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            {qrcodes.length} QR code{qrcodes.length !== 1 ? 's' : ''} saved
          </p>
        </div>
        
        <a
          href="/"
          style={{
            padding:      '12px 24px',
            borderRadius: '12px',
            border:       'none',
            cursor:       'pointer',
            fontWeight:   '700',
            fontSize:     '14px',
            background:   'linear-gradient(135deg, #0284c7, #0ea5e9)',
            color:        'white',
            textDecoration: 'none',
            boxShadow:    '0 4px 15px rgba(2,132,199,0.3)'
          }}
        >
          + Create New QR
        </a>
      </div>

      {/* Search + Filter */}
      <div style={{
        display:      'flex',
        gap:          '12px',
        marginBottom: '24px',
        flexWrap:     'wrap'
      }}>
        {/* Search */}
        <input
          type="text"
          placeholder="🔍 Search QR codes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex:         1,
            minWidth:     '200px',
            background:   'rgba(255,255,255,0.05)',
            border:       '1px solid rgba(255,255,255,0.1)',
            borderRadius: '10px',
            padding:      '12px 16px',
            color:        'white',
            fontSize:     '14px',
            outline:      'none'
          }}
        />

        {/* Type Filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {QR_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                padding:      '10px 16px',
                borderRadius: '10px',
                border:       'none',
                cursor:       'pointer',
                fontSize:     '13px',
                fontWeight:   '600',
                background:   filter === type
                  ? 'rgba(2,132,199,0.2)'
                  : 'rgba(255,255,255,0.05)',
                color:        filter === type ? '#38bdf8' : '#64748b',
                outline:      filter === type
                  ? '1px solid rgba(2,132,199,0.4)'
                  : '1px solid rgba(255,255,255,0.08)',
                textTransform: 'capitalize'
              }}
            >
              {type === 'all' ? '🔲 All' : `${typeEmoji(type)} ${type}`}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap:                 '16px',
        marginBottom:        '32px'
      }}>
        {[
          { label: 'Total QR Codes', value: qrcodes.length,                                    emoji: '🔲' },
          { label: 'Total Scans',    value: qrcodes.reduce((a, b) => a + (b.scan_count || 0), 0), emoji: '📊' },
          { label: 'URL QR Codes',   value: qrcodes.filter(q => q.type === 'url').length,      emoji: '🔗' },
          { label: 'PDF QR Codes',   value: qrcodes.filter(q => q.type === 'pdf').length,      emoji: '📄' }
        ].map((stat) => (
          <div key={stat.label} style={{
            background:   'rgba(255,255,255,0.03)',
            border:       '1px solid rgba(255,255,255,0.08)',
            borderRadius: '16px',
            padding:      '20px',
            textAlign:    'center'
          }}>
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{stat.emoji}</div>
            <div style={{ color: 'white', fontSize: '24px', fontWeight: '800' }}>
              {stat.value}
            </div>
            <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* QR Codes Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
          <p>Loading your QR codes...</p>
        </div>
      ) : qrcodes.length === 0 ? (
        <div style={{
          textAlign:    'center',
          padding:      '80px 40px',
          background:   'rgba(255,255,255,0.03)',
          border:       '1px solid rgba(255,255,255,0.08)',
          borderRadius: '20px'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔲</div>
          <h3 style={{ color: 'white', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>
            No QR codes yet
          </h3>
          <p style={{ color: '#64748b', marginBottom: '24px' }}>
            Create your first QR code and save it to see it here
          </p>
          <a href="/" style={{
            padding:        '12px 28px',
            borderRadius:   '12px',
            background:     'linear-gradient(135deg, #0284c7, #0ea5e9)',
            color:          'white',
            textDecoration: 'none',
            fontWeight:     '700',
            fontSize:       '14px'
          }}>
            Create QR Code
          </a>
        </div>
      ) : (
        <div style={{
          display:             'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap:                 '16px'
        }}>
          {qrcodes.map((qr) => (
            <div
              key={qr.id}
              style={{
                background:   'rgba(255,255,255,0.03)',
                border:       '1px solid rgba(255,255,255,0.08)',
                borderRadius: '16px',
                padding:      '20px',
                transition:   'all 0.2s'
              }}
            >
              {/* QR Preview + Info */}
              <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                {/* QR Image */}
                <div style={{
                  background:     qr.design?.bgColor || '#ffffff',
                  borderRadius:   '10px',
                  padding:        '8px',
                  width:          '80px',
                  height:         '80px',
                  flexShrink:     0,
                  display:        'flex',
                  alignItems:     'center',
                  justifyContent: 'center'
                }}>
                  {qrImages[qr.id] ? (
                    <img src={qrImages[qr.id]} alt="QR"
                      style={{ width: '64px', height: '64px' }} />
                  ) : (
                    <div style={{ fontSize: '32px' }}>🔲</div>
                  )}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {editId === qr.id ? (
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '6px' }}>
                      <input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        style={{
                          flex:         1,
                          background:   'rgba(255,255,255,0.08)',
                          border:       '1px solid rgba(255,255,255,0.2)',
                          borderRadius: '6px',
                          padding:      '4px 8px',
                          color:        'white',
                          fontSize:     '13px',
                          outline:      'none'
                        }}
                      />
                      <button onClick={() => handleRename(qr.id)}
                        style={{
                          background: '#0284c7', border: 'none',
                          borderRadius: '6px', color: 'white',
                          fontSize: '12px', cursor: 'pointer', padding: '4px 8px'
                        }}>✓</button>
                      <button onClick={() => setEditId(null)}
                        style={{
                          background: 'rgba(255,255,255,0.08)', border: 'none',
                          borderRadius: '6px', color: '#94a3b8',
                          fontSize: '12px', cursor: 'pointer', padding: '4px 8px'
                        }}>✕</button>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                      <span style={{
                        color: 'white', fontWeight: '700',
                        fontSize: '14px', overflow: 'hidden',
                        textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                      }}>
                        {qr.name || 'Untitled QR Code'}
                      </span>
                      <button
                        onClick={() => { setEditId(qr.id); setEditName(qr.name || ''); }}
                        style={{
                          background: 'none', border: 'none',
                          color: '#64748b', cursor: 'pointer',
                          fontSize: '12px', flexShrink: 0
                        }}
                      >✏️</button>
                    </div>
                  )}

                  {/* Type Badge */}
                  <div style={{
                    display:      'inline-flex',
                    alignItems:   'center',
                    gap:          '4px',
                    background:   'rgba(2,132,199,0.15)',
                    border:       '1px solid rgba(2,132,199,0.2)',
                    borderRadius: '999px',
                    padding:      '2px 10px',
                    fontSize:     '11px',
                    fontWeight:   '600',
                    color:        '#38bdf8',
                    marginBottom: '6px',
                    textTransform: 'uppercase'
                  }}>
                    {typeEmoji(qr.type)} {qr.type}
                  </div>

                  {/* Date */}
                  <div style={{ color: '#475569', fontSize: '11px' }}>
                    {formatDate(qr.created_at)}
                  </div>
                </div>
              </div>

              {/* Scan Count */}
              <div style={{
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'space-between',
                background:   'rgba(255,255,255,0.03)',
                borderRadius: '10px',
                padding:      '10px 14px',
                marginBottom: '14px'
              }}>
                <span style={{ color: '#64748b', fontSize: '13px' }}>
                  📊 Total Scans
                </span>
                <span style={{
                  color: '#38bdf8', fontWeight: '800', fontSize: '18px'
                }}>
                  {qr.scan_count || 0}
                </span>
              </div>

              {/* Actions */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <button
                  onClick={() => handleDownload(qr)}
                  style={{
                    padding:      '10px',
                    borderRadius: '10px',
                    border:       '1px solid rgba(255,255,255,0.1)',
                    background:   'rgba(255,255,255,0.05)',
                    color:        '#cbd5e1',
                    fontSize:     '13px',
                    fontWeight:   '600',
                    cursor:       'pointer'
                  }}
                >
                  📥 Download
                </button>
                <button
                  onClick={() => handleDelete(qr.id)}
                  style={{
                    padding:      '10px',
                    borderRadius: '10px',
                    border:       '1px solid rgba(239,68,68,0.2)',
                    background:   'rgba(239,68,68,0.08)',
                    color:        '#f87171',
                    fontSize:     '13px',
                    fontWeight:   '600',
                    cursor:       'pointer'
                  }}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyQRCodes;