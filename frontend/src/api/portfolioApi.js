import axiosClient from './axiosClient';
import { FALLBACK_HOME_PORTFOLIO, getFallbackProjectBySlug } from '../data/portfolioFallback';

function isCanceledError(error, signal) {
  return (
    signal?.aborted ||
    error?.code === 'ERR_CANCELED' ||
    error?.name === 'CanceledError'
  );
}

export async function fetchHome(signal) {
  try {
    const { data } = await axiosClient.get('/api/portfolio/home', { signal });
    if (data && data.profile) {
      return data;
    }
    return FALLBACK_HOME_PORTFOLIO;
  } catch (error) {
    if (isCanceledError(error, signal)) {
      throw error;
    }
    console.warn('Portfolio API unavailable, rendering fallback portfolio data.', error?.message || error);
    return FALLBACK_HOME_PORTFOLIO;
  }
}

export async function fetchProject(slug, signal) {
  try {
    const { data } = await axiosClient.get(`/api/projects/${encodeURIComponent(slug)}`, { signal });
    return data;
  } catch (error) {
    if (isCanceledError(error, signal)) {
      throw error;
    }
    const fallbackProject = getFallbackProjectBySlug(slug);
    if (fallbackProject) {
      console.warn(`Project API unavailable for "${slug}", rendering fallback project data.`);
      return fallbackProject;
    }
    throw error;
  }
}

export async function sendContactMessage(payload) {
  const { data } = await axiosClient.post('/api/contact', payload);
  return data;
}

export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const data = error?.response?.data;
  if (data?.errors && typeof data.errors === 'object') {
    const first = Object.values(data.errors).flat()[0];
    if (first) return String(first);
  }
  return data?.message || data?.title || fallback;
}
