import axios from 'axios';

const api = axios.create({
  baseURL: process.env.API_BASE || 'https://openlibrary.org',
  timeout: 12000
});

export async function fetchBySubject(subject, limit = 30) {
  const path = `/subjects/${encodeURIComponent(subject)}.json?limit=${limit}`;
  const { data } = await api.get(path);
  return data; // data.works
}

export async function fetchWorkDetails(workKey) {
  const normalized = workKey.startsWith('/works') ? workKey : `/works/${workKey}`;
  const { data } = await api.get(`${normalized}.json`);
  return data; // data.description (string | {value})
}
