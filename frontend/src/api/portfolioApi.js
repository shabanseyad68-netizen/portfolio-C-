import axiosClient from './axiosClient';

export async function fetchHome(signal) {
  const { data } = await axiosClient.get('/api/portfolio/home', { signal });
  return data;
}

export async function fetchProject(slug, signal) {
  const { data } = await axiosClient.get(`/api/projects/${encodeURIComponent(slug)}`, { signal });
  return data;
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
