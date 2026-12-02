export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'https://shaban-portfolio-api.runasp.net'
).replace(/\/+$/, '');

/**
 * Safely resolves an asset path:
 * - Absolute URLs (http/https/data/blob) are returned as-is.
 * - Backend upload paths ("/uploads/...") are prefixed with VITE_API_URL.
 * - Static frontend public paths (e.g. "/images/darak-cover.png") are returned as root-relative paths.
 */
export function getAssetUrl(relativePath) {
  if (!relativePath || typeof relativePath !== 'string') {
    return '';
  }

  const trimmed = relativePath.trim();
  if (!trimmed) {
    return '';
  }

  if (/^(https?:\/\/|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (normalizedPath.startsWith('/uploads/')) {
    return `${API_BASE_URL}${normalizedPath}`;
  }

  return normalizedPath;
}

export const STATIC_CV_URL = '/Shaban_Sayed_CV.pdf';

export function getCvDownloadUrl(hasBackendCv = false) {
  return hasBackendCv ? `${API_BASE_URL}/api/profile/cv` : STATIC_CV_URL;
}
