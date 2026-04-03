import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Articles
export const getArticles = async (params = {}) => {
  const response = await api.get('/articles', { params });
  return response.data;
};

export const getArticleBySlug = async (slug) => {
  const response = await api.get(`/articles/${slug}`);
  return response.data;
};

export const getCategories = async () => {
  const response = await api.get('/articles/categories');
  return response.data;
};

export const getFeaturedArticles = async () => {
  const response = await api.get('/articles', { params: { featured: 'true' } });
  return response.data;
};

// Subscribers
export const subscribe = async (data) => {
  const response = await api.post('/subscribers', data);
  return response.data;
};

// Contact
export const submitContact = async (data) => {
  const response = await api.post('/contact', data);
  return response.data;
};

export default api;
