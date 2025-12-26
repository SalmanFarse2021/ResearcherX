import axios from 'axios';
import { auth } from './firebase';

// Use relative path - Next.js rewrite will handle the proxy to 5001
const baseURL = '/api';


const api = axios.create({
    baseURL,
});

// Add a request interceptor to attach the token
// Add a request interceptor to attach the token
api.interceptors.request.use(async (config) => {
    // Wait for auth to initialize
    await auth.authStateReady();
    const user = auth.currentUser;
    if (user) {
        const token = await user.getIdToken();
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const createTask = async (prompt: string, depth: string = 'standard') => {
    const response = await api.post('/jobs', { prompt, depth });
    return response.data;
};

export const getTask = async (id: string) => {
    const response = await api.get(`/jobs/${id}`);
    return response.data;
};

export const downloadJobReport = async (jobId: string, title: string) => {
    const response = await api.get(`/jobs/${jobId}/report`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${title.slice(0, 30).trim()}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
};

export const getUserTasks = async () => {
    const response = await api.get(`/jobs`);
    return response.data;
};

export const retryJob = async (id: string) => {
    // Determine prompt and depth from existing job or just pass ID to backend to clone?
    // Easiest is to fetch job then create new one.
    // Ideally backend handles cloning.
    // let's do frontend orchestration for speed: getTask -> createTask
    const { job } = await getTask(id);
    return createTask(job.prompt, job.depth);
};

export default api;
