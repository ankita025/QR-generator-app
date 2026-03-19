import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' }
});

// ─── QR API ───────────────────────────────────────────────
export const generateQR        = (data) => api.post('/qr/generate', data);
export const getQRTypes        = ()     => api.get('/qr/types');

// ─── Barcode API ──────────────────────────────────────────
export const generateBarcode   = (data) => api.post('/barcode/generate', data);
export const getBarcodeFormats = ()     => api.get('/barcode/formats');

// ─── Upload API ───────────────────────────────────────────
export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return api.post('/upload/file', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
};
export const deleteFile = (filename) => api.delete(`/upload/file/${filename}`);

// ─── QR Codes (Database) API ──────────────────────────────
export const getAllQRCodes   = (params) => api.get('/qrcodes', { params });
export const getQRCode       = (id)     => api.get(`/qrcodes/${id}`);
export const saveQRCode      = (data)   => api.post('/qrcodes', data);
export const deleteQRCode    = (id)     => api.delete(`/qrcodes/${id}`);
export const incrementScan   = (id)     => api.patch(`/qrcodes/${id}/scan`);
export const updateQRCode    = (id, data) => api.patch(`/qrcodes/${id}`, data);

export default api;