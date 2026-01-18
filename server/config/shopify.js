/**
 * Shopify API Configuration
 * Handles OAuth URL generation and token exchange
 */

/**
 * Get the app installation URL for a shop
 * @param {string} shop - The shop domain (e.g., 'example.myshopify.com')
 * @returns {string} - Installation URL
 */
const getInstallUrl = (shop) => {
  const redirectUri = `${process.env.HOST}/api/auth/callback`;
  const scopes = process.env.SCOPES || 'read_products,write_products,read_orders,write_orders';
  
  return `https://${shop}/admin/oauth/authorize?client_id=${process.env.SHOPIFY_API_KEY}&scope=${scopes}&redirect_uri=${encodeURIComponent(redirectUri)}`;
};

/**
 * Exchange authorization code for access token
 * @param {string} shop - Shop domain
 * @param {string} code - Authorization code from OAuth
 * @returns {Promise<Object>} - Access token response
 */
const exchangeToken = async (shop, code) => {
  const response = await fetch(`https://${shop}/admin/oauth/access_token`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      client_id: process.env.SHOPIFY_API_KEY,
      client_secret: process.env.SHOPIFY_API_SECRET,
      code,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to exchange token: ${response.statusText}`);
  }

  return response.json();
};

/**
 * Shopify API configuration object
 */
const shopifyConfig = {
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecret: process.env.SHOPIFY_API_SECRET,
  scopes: process.env.SCOPES || 'read_products,write_products,read_orders,write_orders',
  hostName: process.env.HOST ? process.env.HOST.replace(/https?:\/\//, '') : 'localhost',
  apiVersion: '2024-01',
  isEmbeddedApp: true,
};

module.exports = {
  shopifyConfig,
  getInstallUrl,
  exchangeToken,
};
