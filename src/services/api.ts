import axios from 'axios';
import { User, LoginCredentials, RegisterData, Topic, TopicPayload, Question } from '../types';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: async (credentials: LoginCredentials) => {
    const formData = new FormData();
    formData.append('username', credentials.email);
    formData.append('password', credentials.password);
    
    const response = await api.post('/token', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  register: async (userData: RegisterData) => {
    // Transform field names to match backend expectations
    const formattedData = {
      email: userData.email,
      password: userData.password,
      first_name: userData.firstName,
      last_name: userData.lastName,
      role: userData.role
    };
    const response = await api.post('/users/', formattedData);
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/users/me/');
    return response.data;
  },
};

// Topics & Questions API
export const topicsApi = {
  createTopic: async (topicData: TopicPayload): Promise<Topic> => {
    const response = await api.post('/topics/', topicData);
    return response.data;
  },

  getTopics: async (): Promise<Topic[]> => {
    const response = await api.get('/topics/');
    return response.data;
  },

  createQuestion: async (payload: { topic_id: number; text: string }): Promise<Question> => {
    const response = await api.post('/questions/', payload);
    return response.data;
  },

  getQuestionsForTopic: async (topicId: number): Promise<Question[]> => {
    const response = await api.get(`/topics/${topicId}/questions`);
    return response.data;
  },
};

export default api;
