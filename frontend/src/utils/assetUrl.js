export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'https://localhost:7001'
).replace(/\/+$/, '');

/**
 * Safely resolves a relative backend asset path (e.g. "/uploads/projects/abc.webp")
 * against VITE_API_BASE_URL for both localhost and MonsterASP.NET deployments.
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
  return `${API_BASE_URL}${normalizedPath}`;
}

export function getCvDownloadUrl() {
  return `${API_BASE_URL}/api/profile/cv`;
}
