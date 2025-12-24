import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
});

export const createTask = async (prompt: string, userId: string) => {
    const response = await api.post('/tasks', { prompt, userId });
    return response.data;
};

export const getTask = async (id: string) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
};

export const getUserTasks = async (userId: string) => {
    const response = await api.get(`/tasks/user/${userId}`);
    return response.data;
};
