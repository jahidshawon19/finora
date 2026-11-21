import axios from 'axios';
const api = axios.create({ baseURL: '/api' });
api.interceptors.request.use(config => { const token = localStorage.getItem('finora_token'); if (token) config.headers.Authorization = `Bearer ${token}`; return config; });
api.interceptors.response.use(r => r, e => { if (e.response?.status === 401 && localStorage.getItem('finora_token')) { localStorage.removeItem('finora_token'); localStorage.removeItem('finora_user'); window.dispatchEvent(new Event('finora:logout')); } return Promise.reject(e); });
export default api;
