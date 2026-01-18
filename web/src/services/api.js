
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const request = async (endpoint, options = {}, shop = '') => {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  

  if (shop) {
    url.searchParams.set('shop', shop);
  }

  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include', 
  };

  try {
    const response = await fetch(url.toString(), config);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};


export const getMessage = async (shop = '') => {
  return request('/api/shop/message', { method: 'GET' }, shop);
};


export const saveMessage = async (messageData, shop = '') => {
  return request('/api/shop/message', {
    method: 'POST',
    body: JSON.stringify(messageData),
  }, shop);
};


export const getShopInfo = async (shop = '') => {
  return request('/api/shop/info', { method: 'GET' }, shop);
};


export const verifyAuth = async () => {
  return request('/api/auth/verify', { method: 'GET' });
};

export const healthCheck = async () => {
  return request('/api/shop/health', { method: 'GET' });
};

export default {
  getMessage,
  saveMessage,
  getShopInfo,
  verifyAuth,
  healthCheck,
};
