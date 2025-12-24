import axios from 'axios';
import { auth } from './firebase';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
});

// Add a request interceptor to attach the token
api.interceptors.request.use(async (config) => {
    const user = auth.currentUser;
    if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const createTask = async (prompt: string) => {
    const response = await api.post('/tasks', { prompt });
    return response.data;
};

export const getTask = async (id: string) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
};

export const getUserTasks = async () => {
    const response = await api.get(`/tasks`);
    return response.data;
};

export default api;
