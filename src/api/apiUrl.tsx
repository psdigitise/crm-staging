import axios from 'axios';
import { getUserSession } from '../utils/session';

export const apiUrl = {
    apiUrlConfig: "http://147.79.67.128:8000",
};

export const apiAxios = axios.create({
    baseURL: apiUrl.apiUrlConfig,
});


export const getAuthToken = () => {
    const session = getUserSession();
    if (session?.api_key && session?.api_secret) {
        return `token ${session.api_key}:${session.api_secret}`;
    }
    
    return null;
};

// ✅ Add this line back for old imports
export const AUTH_TOKEN = getAuthToken();

apiAxios.interceptors.request.use(
    (config) => {
        const token = getAuthToken();
        if (token) config.headers.Authorization = token;
        return config;
    },
    (error) => Promise.reject(error)
);

apiAxios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401 || error.response?.status === 403) {
        }
        return Promise.reject(error);
    }
);

export const getAuthHeaders = () => {
    const token = getAuthToken();
    return {
        ...(token && { Authorization: token }),
        'Content-Type': 'application/json'
    };
};
