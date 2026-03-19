import React from 'react';

export default function QRInputForm({ qrType, formData, onFormChange }) {

  const handleChange = (field, value) => {
    onFormChange({ ...formData, [field]: value });
  };

  if (qrType === 'url') return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">Website URL</label>
      <input
        type="text"
        placeholder="https://example.com"
        value={formData.url || ''}
        onChange={(e) => handleChange('url', e.target.value)}
        className="input-field"
      />
    </div>
  );

  if (qrType === 'text') return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">Plain Text</label>
      <textarea
        placeholder="Enter your text here..."
        value={formData.text || ''}
        onChange={(e) => handleChange('text', e.target.value)}
        rows={4}
        className="input-field resize-none"
      />
    </div>
  );

  if (qrType === 'wifi') return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">Network Name (SSID)</label>
      <input
        type="text"
        placeholder="MyWiFiNetwork"
        value={formData.ssid || ''}
        onChange={(e) => handleChange('ssid', e.target.value)}
        className="input-field"
      />
      <label className="text-sm font-medium text-gray-300">Password</label>
      <input
        type="password"
        placeholder="WiFi Password"
        value={formData.password || ''}
        onChange={(e) => handleChange('password', e.target.value)}
        className="input-field"
      />
      <label className="text-sm font-medium text-gray-300">Security</label>
      <select
        value={formData.security || 'WPA'}
        onChange={(e) => handleChange('security', e.target.value)}
        className="input-field"
      >
        <option value="WPA">WPA/WPA2</option>
        <option value="WEP">WEP</option>
        <option value="nopass">No Password</option>
      </select>
    </div>
  );

  if (qrType === 'contact') return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">Full Name</label>
      <input
        type="text"
        placeholder="John Doe"
        value={formData.name || ''}
        onChange={(e) => handleChange('name', e.target.value)}
        className="input-field"
      />
      <label className="text-sm font-medium text-gray-300">Phone</label>
      <input
        type="tel"
        placeholder="+1 234 567 8900"
        value={formData.phone || ''}
        onChange={(e) => handleChange('phone', e.target.value)}
        className="input-field"
      />
      <label className="text-sm font-medium text-gray-300">Email</label>
      <input
        type="email"
        placeholder="john@example.com"
        value={formData.email || ''}
        onChange={(e) => handleChange('email', e.target.value)}
        className="input-field"
      />
      <label className="text-sm font-medium text-gray-300">Company</label>
      <input
        type="text"
        placeholder="Company Name"
        value={formData.company || ''}
        onChange={(e) => handleChange('company', e.target.value)}
        className="input-field"
      />
    </div>
  );

  if (qrType === 'pdf' || qrType === 'image') return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-gray-300">
        Upload {qrType === 'pdf' ? 'PDF' : 'Image'}
      </label>
      <div
        className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer hover:border-blue-500 transition-colors"
        onClick={() => document.getElementById('fileInput').click()}
      >
        {formData.fileName ? (
          <div>
            <div className="text-2xl mb-1">✅</div>
            <div className="text-sm text-green-400">{formData.fileName}</div>
          </div>
        ) : (
          <div>
            <div className="text-3xl mb-2">{qrType === 'pdf' ? '📄' : '🖼️'}</div>
            <div className="text-sm text-gray-400">Click to upload</div>
          </div>
        )}
      </div>
      <input
        id="fileInput"
        type="file"
        accept={qrType === 'pdf' ? '.pdf' : 'image/*'}
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            handleChange('fileName', file.name);
            handleChange('fileUrl', URL.createObjectURL(file));
          }
        }}
        className="hidden"
      />
    </div>
  );

  return null;
}