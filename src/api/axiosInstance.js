import axios from 'axios';

const configuredUrl = import.meta.env.VITE_BASE_URL ||
    import.meta.env.VITE_BASE_URL_BACKEND || '/api';
const backendUrl = configuredUrl.replace(/\/+$/, '');

const instance = axios.create({
    baseURL: backendUrl.endsWith('/api') ? backendUrl : `${backendUrl}/api`,
    withCredentials: true
});

export default instance;