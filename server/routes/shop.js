const express = require('express');
const router = express.Router();
const { verifyShopifyAuth } = require('../middlewares/verifyShopifyAuth');
const { getMessage, saveMessage } = require('../controllers/shopController');


router.get('/message', async (req, res) => {
  try {
    const shop = req.query.shop || req.session?.shop;
    
    if (!shop) {
      return res.status(400).json({
        success: false,
        error: 'Shop parameter is required.',
      });
    }

    req.shopDomain = shop;
    await getMessage(req, res);
  } catch (error) {
    console.error('Get message route error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error.',
    });
  }
});

router.post('/message', verifyShopifyAuth, saveMessage);

router.get('/info', verifyShopifyAuth, async (req, res) => {
  try {
    const Shop = require('../models/Shop');
    const shopData = await Shop.findByShop(req.shopDomain);

    if (!shopData) {
      return res.status(404).json({
        success: false,
        error: 'Shop not found.',
      });
    }

    res.json({
      success: true,
      data: {
        shop: shopData.shop,
        installedAt: shopData.installedAt,
        isActive: shopData.isActive,
        message: shopData.getPublicMessage(),
      },
    });
  } catch (error) {
    console.error('Get shop info error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch shop info.',
    });
  }
});


router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
