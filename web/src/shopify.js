
export const getApiKey = () => {
  if (import.meta.env.VITE_SHOPIFY_API_KEY) {
    return import.meta.env.VITE_SHOPIFY_API_KEY;
  }
  
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('apiKey') || '';
};


export const getHost = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('host') || '';
};

export const getShop = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('shop') || '';
};


export const appBridgeConfig = {
  apiKey: getApiKey(),
  host: getHost(),
  forceRedirect: true,
};


export const isEmbedded = () => {
  return window.top !== window.self;
};


export const getAuthHeaders = () => {
  const shop = getShop();
  return {
    'Content-Type': 'application/json',
    'X-Shopify-Shop': shop,
  };
};

export default {
  getApiKey,
  getHost,
  getShop,
  appBridgeConfig,
  isEmbedded,
  getAuthHeaders,
};
