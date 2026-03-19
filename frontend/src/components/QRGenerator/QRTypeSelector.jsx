import React from 'react';

const QR_TYPES = [
  { id: 'url',     label: 'URL',     emoji: '🔗' },
  { id: 'text',    label: 'Text',    emoji: '📝' },
  { id: 'wifi',    label: 'WiFi',    emoji: '📶' },
  { id: 'contact', label: 'Contact', emoji: '👤' },
  { id: 'pdf',     label: 'PDF',     emoji: '📄' },
  { id: 'image',   label: 'Image',   emoji: '🖼️' },
];

export default function QRTypeSelector({ activeType, onTypeChange }) {
  return (
    <div className="mb-4">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">
        Select QR Type
      </h3>
      <div className="grid grid-cols-3 gap-2">
        {QR_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => onTypeChange(type.id)}
            className={`p-3 rounded-xl border transition-all duration-200 text-left
              ${activeType === type.id
                ? 'bg-blue-600/20 border-blue-500 text-white'
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
          >
            <div className="text-xl mb-1">{type.emoji}</div>
            <div className="text-xs font-semibold">{type.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}