const express = require('express');
const router = express.Router();
const { verifyWebhookMiddleware } = require('../middlewares/verifyShopifyAuth');
const { deactivateShop } = require('../controllers/shopController');


router.post('/', verifyWebhookMiddleware, async (req, res) => {
  const topic = req.get('X-Shopify-Topic');
  const shop = req.get('X-Shopify-Shop-Domain');
  const webhookId = req.get('X-Shopify-Webhook-Id');

  console.log(`📨 Webhook received: ${topic} from ${shop} (ID: ${webhookId})`);

  try {
    switch (topic) {
      case 'app/uninstalled':
        await handleAppUninstalled(shop, req.body);
        break;
      
      case 'shop/update':
        await handleShopUpdate(shop, req.body);
        break;
      
      case 'orders/create':
        await handleOrderCreate(shop, req.body);
        break;
      
      default:
        console.log(`⚠️ Unhandled webhook topic: ${topic}`);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(`❌ Webhook processing error for ${topic}:`, error);
    res.status(200).json({ success: true, warning: 'Processing error logged' });
  }
});


const handleAppUninstalled = async (shop, data) => {
  console.log(`🗑️ App uninstalled from: ${shop}`);
  
  await deactivateShop(shop);
  
  console.log(`✅ Shop ${shop} data cleaned up`);
};


const handleShopUpdate = async (shop, data) => {
  console.log(`🏪 Shop updated: ${shop}`);
};


const handleOrderCreate = async (shop, data) => {
  console.log(`🛒 New order from: ${shop}, Order ID: ${data.id}`);
};
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'Webhook endpoint active',
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
