import React from 'react';
import { uploadFile } from '../../services/api';

const QRStep2Content = ({
  qrType, formData, onFormChange,
  onNext, onBack, design, onDesignChange
}) => {

  const handleChange = (field, value) => {
    onFormChange({ ...formData, [field]: value });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      onFormChange({ ...formData, uploading: true });
      const res = await uploadFile(file);
      onFormChange({
        ...formData,
        fileUrl:   res.data.url,
        fileName:  res.data.originalName,
        uploading: false
      });
    } catch (err) {
      console.error('Upload failed:', err);
      onFormChange({ ...formData, uploading: false });
    }
  };

  const isValid = () => {
    if (qrType === 'url')     return !!formData.url;
    if (qrType === 'text')    return !!formData.text;
    if (qrType === 'wifi')    return !!formData.ssid;
    if (qrType === 'contact') return !!formData.name;
    if (qrType === 'pdf')     return !!formData.fileUrl;
    if (qrType === 'image')   return !!formData.fileUrl;
    return false;
  };

  const inputStyle = {
    width:        '100%',
    background:   'rgba(255,255,255,0.05)',
    border:       '1px solid rgba(255,255,255,0.1)',
    borderRadius: '10px',
    padding:      '12px 16px',
    color:        'white',
    fontSize:     '14px',
    outline:      'none',
    boxSizing:    'border-box',
    marginBottom: '12px'
  };

  const labelStyle = {
    fontSize:     '13px',
    color:        '#cbd5e1',
    marginBottom: '6px',
    display:      'block',
    fontWeight:   '500'
  };

  const renderForm = () => {
    if (qrType === 'url') return (
      <>
        <label style={labelStyle}>Website URL *</label>
        <input
          type="url"
          placeholder="https://example.com"
          value={formData.url || ''}
          onChange={(e) => handleChange('url', e.target.value)}
          style={inputStyle}
        />
      </>
    );

    if (qrType === 'text') return (
      <>
        <label style={labelStyle}>Plain Text *</label>
        <textarea
          placeholder="Enter your text here..."
          value={formData.text || ''}
          onChange={(e) => handleChange('text', e.target.value)}
          rows={5}
          style={{ ...inputStyle, resize: 'none' }}
        />
      </>
    );

    if (qrType === 'wifi') return (
      <>
        <label style={labelStyle}>Network Name (SSID) *</label>
        <input type="text" placeholder="MyWiFiNetwork"
          value={formData.ssid || ''}
          onChange={(e) => handleChange('ssid', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Password</label>
        <input type="password" placeholder="WiFi Password"
          value={formData.password || ''}
          onChange={(e) => handleChange('password', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Security Type</label>
        <select
          value={formData.security || 'WPA'}
          onChange={(e) => handleChange('security', e.target.value)}
          style={inputStyle}
        >
          <option value="WPA">WPA/WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">No Password</option>
        </select>
      </>
    );

    if (qrType === 'contact') return (
      <>
        <label style={labelStyle}>Full Name *</label>
        <input type="text" placeholder="John Doe"
          value={formData.name || ''}
          onChange={(e) => handleChange('name', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Phone</label>
        <input type="tel" placeholder="+1 234 567 8900"
          value={formData.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Email</label>
        <input type="email" placeholder="john@example.com"
          value={formData.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Company</label>
        <input type="text" placeholder="Company Name"
          value={formData.company || ''}
          onChange={(e) => handleChange('company', e.target.value)}
          style={inputStyle} />
        <label style={labelStyle}>Website</label>
        <input type="url" placeholder="https://example.com"
          value={formData.website || ''}
          onChange={(e) => handleChange('website', e.target.value)}
          style={inputStyle} />
      </>
    );

    if (qrType === 'pdf' || qrType === 'image') return (
      <>
        <label style={labelStyle}>
          Upload {qrType === 'pdf' ? 'PDF File' : 'Image'} *
        </label>
        <div
          onClick={() => document.getElementById('fileInput').click()}
          style={{
            border:         '2px dashed rgba(255,255,255,0.15)',
            borderRadius:   '14px',
            padding:        '40px 20px',
            textAlign:      'center',
            cursor:         'pointer',
            marginBottom:   '12px',
            transition:     'all 0.2s',
            background:     formData.fileName
              ? 'rgba(74,222,128,0.05)'
              : 'rgba(255,255,255,0.02)'
          }}
        >
          {formData.uploading ? (
            <div style={{ color: '#38bdf8' }}>⏳ Uploading...</div>
          ) : formData.fileName ? (
            <>
              <div style={{ fontSize: '32px', marginBottom: '8px' }}>✅</div>
              <div style={{ color: '#4ade80', fontWeight: '600', fontSize: '14px' }}>
                {formData.fileName}
              </div>
              <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
                Click to change file
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: '40px', marginBottom: '10px' }}>
                {qrType === 'pdf' ? '📄' : '🖼️'}
              </div>
              <div style={{ color: '#cbd5e1', fontWeight: '600', fontSize: '14px' }}>
                Click to upload {qrType === 'pdf' ? 'PDF' : 'Image'}
              </div>
              <div style={{ color: '#64748b', fontSize: '12px', marginTop: '4px' }}>
                Max size: 10MB
              </div>
            </>
          )}
        </div>
        <input
          id="fileInput" type="file"
          accept={qrType === 'pdf' ? '.pdf' : 'image/*'}
          onChange={handleFileUpload}
          style={{ display: 'none' }}
        />
      </>
    );
  };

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
          2. Add content to your QR code
        </h2>
        <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '28px' }}>
          Fill in the details for your QR code
        </p>

        {/* QR Name */}
        <div style={{
          background:   'rgba(255,255,255,0.03)',
          border:       '1px solid rgba(255,255,255,0.08)',
          borderRadius: '14px',
          padding:      '20px',
          marginBottom: '16px'
        }}>
          <label style={{ ...labelStyle, fontSize: '15px', fontWeight: '600', color: 'white' }}>
            📛 Name of the QR Code
          </label>
          <p style={{ color: '#64748b', fontSize: '12px', marginBottom: '10px' }}>
            Give a name to identify your QR code
          </p>
          <input
            type="text"
            placeholder="e.g. My Website QR"
            value={design.qrName || ''}
            onChange={(e) => onDesignChange({ ...design, qrName: e.target.value })}
            style={{ ...inputStyle, marginBottom: 0 }}
          />
        </div>

        {/* Main Content */}
        <div style={{
          background:   'rgba(255,255,255,0.03)',
          border:       '1px solid rgba(255,255,255,0.08)',
          borderRadius: '14px',
          padding:      '20px',
          marginBottom: '16px'
        }}>
          <label style={{ ...labelStyle, fontSize: '15px', fontWeight: '600', color: 'white', marginBottom: '16px' }}>
            {qrType === 'url'     ? '🔗 Website URL'        :
             qrType === 'text'    ? '📝 Text Content'       :
             qrType === 'wifi'    ? '📶 WiFi Credentials'   :
             qrType === 'contact' ? '👤 Contact Information':
             qrType === 'pdf'     ? '📄 PDF File'           :
                                    '🖼️ Image File'          }
          </label>
          {renderForm()}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
          <button
            onClick={onBack}
            style={{
              padding:      '14px 32px',
              borderRadius: '12px',
              border:       '1px solid rgba(255,255,255,0.1)',
              background:   'rgba(255,255,255,0.05)',
              color:        '#94a3b8',
              fontWeight:   '600',
              fontSize:     '15px',
              cursor:       'pointer'
            }}
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            disabled={!isValid()}
            style={{
              padding:      '14px 40px',
              borderRadius: '12px',
              border:       'none',
              cursor:       isValid() ? 'pointer' : 'not-allowed',
              fontWeight:   '700',
              fontSize:     '15px',
              background:   isValid()
                ? 'linear-gradient(135deg, #0284c7, #0ea5e9)'
                : 'rgba(255,255,255,0.1)',
              color:        isValid() ? 'white' : '#64748b',
              boxShadow:    isValid()
                ? '0 4px 20px rgba(2,132,199,0.4)'
                : 'none'
            }}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRStep2Content;