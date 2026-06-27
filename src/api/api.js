import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.REACT_APP_API_URL || 'https://your.api.url';

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('userToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      return Promise.reject(error.response.data || error.message);
    }
    return Promise.reject(error.message);
  },
);

export async function loginUser(credentials) {
  const response = await api.post('/auth/login', credentials);
  return response.data;
}

export async function registerNodal(data) {
  const response = await api.post('/nodal/register', data);
  return response.data;
}

export async function verifyOTP(email, otp) {
  const response = await api.post('/auth/verify-otp', { email, otp });
  return response.data;
}

export async function requestPasswordReset(email) {
  const response = await api.post('/auth/request-password-reset', { email });
  return response.data;
}

export async function getDashboardsData(userRole) {
  const response = await api.get(`/dashboard/${userRole.toLowerCase()}`);
  return response.data;
}

export async function submitReport(reportData) {
  const response = await api.post('/reports', reportData);
  return response.data;
}

export async function fetchPendingTasks(role) {
  const response = await api.get(`/tasks/pending/${role.toLowerCase()}`);
  return response.data;
}

export async function updateLetterStatus(letterId, status) {
  const response = await api.put(`/letters/${letterId}/status`, { status });
  return response.data;
}

export async function approveNodalRegistration(nodalId, approved) {
  const response = await api.put(`/nodal/${nodalId}/approval`, { approved });
  return response.data;
}

export async function assignTaskToOfficer(taskId, officerId) {
  const response = await api.put(`/tasks/${taskId}/assign`, { officerId });
  return response.data;
}
