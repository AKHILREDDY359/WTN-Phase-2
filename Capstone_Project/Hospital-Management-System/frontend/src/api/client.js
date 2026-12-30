const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export function getStoredToken() {
  return localStorage.getItem('medcore_jwt');
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const data = await response.json();
      message = data.message || data.error || message;
    } catch {
      // keep default error message
    }
    throw new Error(message);
  }

  if (response.status === 204) return null;
  const contentType = response.headers.get('content-type') || '';
  return contentType.includes('application/json') ? response.json() : response.text();
}

export const hmsApi = {
  auth: {
    login: (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
    register: (payload) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  },
  departments: {
    list: () => apiRequest('/doctors/departments'),
    create: (payload) => apiRequest('/doctors/departments', { method: 'POST', body: JSON.stringify(payload) }),
  },
  doctors: {
    list: () => apiRequest('/doctors'),
    updateAvailability: (id, payload) =>
      apiRequest(`/doctors/${id}/availability`, { method: 'PUT', body: JSON.stringify(payload) }),
  },
  patients: {
    list: () => apiRequest('/patients'),
    create: (payload) => apiRequest('/patients', { method: 'POST', body: JSON.stringify(payload) }),
  },
  appointments: {
    list: () => apiRequest('/appointments'),
    book: (payload) => apiRequest('/appointments', { method: 'POST', body: JSON.stringify(payload) }),
    updateStatus: (id, status) =>
      apiRequest(`/appointments/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  },
  records: {
    list: () => apiRequest('/records'),
    create: (payload) => apiRequest('/records', { method: 'POST', body: JSON.stringify(payload) }),
  },
  billing: {
    list: () => apiRequest('/billing/invoices'),
    pay: (id, method) =>
      apiRequest(`/billing/invoices/${id}/pay`, { method: 'POST', body: JSON.stringify({ method }) }),
  },
  notifications: {
    list: () => apiRequest('/notifications'),
  },
};
