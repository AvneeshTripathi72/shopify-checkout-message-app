const crypto = require('crypto');
const verifyShopifyAuth = async (req, res, next) => {
  try {
    const shop = req.query.shop || req.session?.shop;
    
    if (!shop) {
      return res.status(401).json({
        success: false,
        error: 'No shop provided. Please install the app first.',
      });
    }

    if (!isValidShopDomain(shop)) {
      return res.status(401).json({
        success: false,
        error: 'Invalid shop domain format.',
      });
    }

    if (!req.session?.accessToken) {
      return res.status(401).json({
        success: false,
        error: 'Session expired. Please reinstall the app.',
        redirect: `/api/auth?shop=${shop}`,
      });
    }

    req.shopDomain = shop;
    req.accessToken = req.session.accessToken;
    
    next();
  } catch (error) {
    console.error('Auth verification error:', error);
    res.status(500).json({
      success: false,
      error: 'Authentication verification failed.',
    });
  }
};


const isValidShopDomain = (shop) => {
  const shopRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]*\.myshopify\.com$/;
  return shopRegex.test(shop);
};


const verifyHmac = (query) => {
  const { hmac, ...params } = query;
  
  if (!hmac) return false;
  
  const sortedParams = Object.keys(params)
    .sort()
    .map(key => `${key}=${params[key]}`)
    .join('&');
  
  const generatedHmac = crypto
    .createHmac('sha256', process.env.SHOPIFY_API_SECRET)
    .update(sortedParams)
    .digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(hmac),
    Buffer.from(generatedHmac)
  );
};


const verifyWebhook = (req) => {
  const hmacHeader = req.get('X-Shopify-Hmac-Sha256');
  
  if (!hmacHeader) return false;
  
  const generatedHmac = crypto
    .createHmac('sha256', process.env.SHOPIFY_API_SECRET)
    .update(req.rawBody || JSON.stringify(req.body))
    .digest('base64');
  
  return crypto.timingSafeEqual(
    Buffer.from(hmacHeader),
    Buffer.from(generatedHmac)
  );
};

const verifyWebhookMiddleware = (req, res, next) => {
  if (!verifyWebhook(req)) {
    return res.status(401).json({
      success: false,
      error: 'Invalid webhook signature.',
    });
  }
  next();
};

module.exports = {
  verifyShopifyAuth,
  isValidShopDomain,
  verifyHmac,
  verifyWebhook,
  verifyWebhookMiddleware,
};
