import React from 'react';

const Navbar = () => {
  const currentPath = window.location.pathname;

  const navLink = (href, label) => (
    <a
      href={href}
      style={{
        color:          currentPath === href ? '#38bdf8' : '#94a3b8',
        textDecoration: 'none',
        fontSize:       '14px',
        fontWeight:     currentPath === href ? '700' : '500',
        padding:        '6px 12px',
        borderRadius:   '8px',
        background:     currentPath === href
          ? 'rgba(2,132,199,0.1)'
          : 'transparent',
        transition:     'all 0.2s'
      }}
    >
      {label}
    </a>
  );

  return (
    <nav style={{
      borderBottom:   '1px solid rgba(255,255,255,0.08)',
      background:     'rgba(15,23,42,0.95)',
      backdropFilter: 'blur(20px)',
      position:       'sticky',
      top:            0,
      zIndex:         100
    }}>
      <div style={{
        maxWidth:       '1280px',
        margin:         '0 auto',
        padding:        '14px 24px',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'space-between'
      }}>

        {/* Logo */}
        <a href="/" style={{
          display:        'flex',
          alignItems:     'center',
          gap:            '10px',
          textDecoration: 'none'
        }}>
          <div style={{
            width:          '38px',
            height:         '38px',
            background:     'linear-gradient(135deg, #0284c7, #0ea5e9)',
            borderRadius:   '10px',
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            fontWeight:     '800',
            fontSize:       '18px',
            color:          'white',
            boxShadow:      '0 4px 15px rgba(2,132,199,0.4)'
          }}>Q</div>
          <span style={{ fontSize: '20px', fontWeight: '800', color: 'white' }}>
            QR<span style={{ color: '#38bdf8' }}>Studio</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div style={{
          display:    'flex',
          alignItems: 'center',
          gap:        '4px'
        }}>
          {navLink('/',            '🔲 QR Generator')}
          {navLink('/my-qrcodes', '📁 My QR Codes' )}
        </div>

        {/* Badge */}
        <div style={{
          background:   'linear-gradient(135deg, rgba(2,132,199,0.2), rgba(14,165,233,0.1))',
          border:       '1px solid rgba(2,132,199,0.3)',
          color:        '#38bdf8',
          fontSize:     '12px',
          fontWeight:   '600',
          padding:      '6px 14px',
          borderRadius: '999px'
        }}>
          ✨ 100% Free Tool
        </div>

      </div>
    </nav>
  );
};

export default Navbar;