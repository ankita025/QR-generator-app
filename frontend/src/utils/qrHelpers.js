export const formatQRData = (type, formData) => {
  switch (type) {
    case 'url':
      return formData.url?.startsWith('http')
        ? formData.url
        : `https://${formData.url}`;
    case 'text':
      return formData.text || '';
    case 'wifi':
      return `WIFI:T:${formData.security || 'WPA'};S:${formData.ssid};P:${formData.password};;`;
    case 'contact':
      return [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `FN:${formData.name || ''}`,
        `TEL:${formData.phone || ''}`,
        `EMAIL:${formData.email || ''}`,
        `ORG:${formData.company || ''}`,
        `URL:${formData.website || ''}`,
        'END:VCARD'
      ].join('\n');
    case 'pdf':
    case 'image':
      return formData.fileUrl || '';
    default:
      return '';
  }
};

export const validateQRInput = (type, formData) => {
  switch (type) {
    case 'url':     return !!formData.url;
    case 'text':    return !!formData.text;
    case 'wifi':    return !!formData.ssid;
    case 'contact': return !!formData.name;
    case 'pdf':
    case 'image':   return !!formData.fileUrl;
    default:        return false;
  }
};

export const downloadFile = (dataUrl, filename) => {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
