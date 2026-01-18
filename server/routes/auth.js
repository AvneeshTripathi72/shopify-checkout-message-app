const express = require('express');
const router = express.Router();
const { getInstallUrl, exchangeToken } = require('../config/shopify');
const { isValidShopDomain, verifyHmac } = require('../middlewares/verifyShopifyAuth');
const { upsertShop } = require('../controllers/shopController');


router.get('/', (req, res) => {
  const { shop } = req.query;

  if (!shop) {
    return res.status(400).json({
      success: false,
      error: 'Missing shop parameter. Please provide ?shop=your-store.myshopify.com',
    });
  }

  if (!isValidShopDomain(shop)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid shop domain. Must be in format: your-store.myshopify.com',
    });
  }

  const installUrl = getInstallUrl(shop);
  console.log(`🔐 Starting OAuth for shop: ${shop}`);
  res.redirect(installUrl);
});


router.get('/callback', async (req, res) => {
  const { shop, code, hmac, state } = req.query;

  try {
    if (!shop || !code) {
      return res.status(400).json({
        success: false,
        error: 'Missing required parameters.',
      });
    }

    if (!verifyHmac(req.query)) {
      console.error('❌ HMAC verification failed for shop:', shop);
      return res.status(401).json({
        success: false,
        error: 'HMAC verification failed. Request may be tampered.',
      });
    }

    console.log(`🔑 Exchanging code for access token: ${shop}`);
    const tokenData = await exchangeToken(shop, code);

    await upsertShop(shop, tokenData.access_token, tokenData.scope);
    console.log(`✅ Shop ${shop} installed successfully`);

    req.session.shop = shop;
    req.session.accessToken = tokenData.access_token;
    const appUrl = process.env.HOST || 'https://localhost:3000';
    const redirectUrl = `https://${shop}/admin/apps/${process.env.SHOPIFY_API_KEY}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.error('❌ OAuth callback error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to complete OAuth flow.',
      details: error.message,
    });
  }
});


router.get('/verify', (req, res) => {
  const shop = req.session?.shop;
  const accessToken = req.session?.accessToken;

  if (shop && accessToken) {
    res.json({
      success: true,
      authenticated: true,
      shop,
    });
  } else {
    res.json({
      success: true,
      authenticated: false,
    });
  }
});


router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: 'Failed to logout.',
      });
    }
    res.json({
      success: true,
      message: 'Logged out successfully.',
    });
  });
});

module.exports = router;
