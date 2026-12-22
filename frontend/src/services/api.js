const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const TOKEN_STORAGE_KEY = 'galeri_karya_token';

export class ApiError extends Error {
  constructor(message, statuscode = 400, data = null) {
    super(message);
    this.statuscode = statuscode;
    this.data = data;
  }
}

function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

function clearSessionAndNotify() {
  try {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new CustomEvent('auth:unauthorized'));
}

async function request(path, options = {}) {
  const { method = 'GET', body, auth = false, isFormData = false } = options;

  const headers = {};
  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = getStoredToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok || (payload && payload.success === false)) {
    const statuscode = payload?.statuscode ?? response.status;
    const message = payload?.message || `Permintaan gagal (${response.status})`;
    if (response.status === 401 && auth) {
      clearSessionAndNotify();
    }
    throw new ApiError(message, statuscode, payload?.data ?? null);
  }

  return payload;
}

export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE_URL}/health`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.json();
}

export const authApi = {
  login(credentials) {
    return request('/v1/auth/login', {
      method: 'POST',
      body: credentials,
    });
  },
  register(payload) {
    return request('/v1/auth/register', {
      method: 'POST',
      body: payload,
    });
  },
};

export const postsApi = {
  list(params = {}) {
    const search = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        search.set(key, String(value));
      }
    });
    const qs = search.toString();
    return request(`/v1/posts${qs ? `?${qs}` : ''}`);
  },
  getById(id) {
    return request(`/v1/posts/${encodeURIComponent(id)}`);
  },
  create(formData) {
    return request('/v1/posts', {
      method: 'POST',
      body: formData,
      auth: true,
      isFormData: true,
    });
  },
  update(id, formData) {
    return request(`/v1/posts/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: formData,
      auth: true,
      isFormData: true,
    });
  },
  remove(id) {
    return request(`/v1/posts/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};
