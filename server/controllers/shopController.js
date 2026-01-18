const Shop = require('../models/Shop');



const getMessage = async (req, res) => {
  try {
    const shop = req.shopDomain || req.query.shop;
    
    if (!shop) {
      return res.status(400).json({
        success: false,
        error: 'Shop domain is required.',
      });
    }

    const shopData = await Shop.findByShop(shop);
    
    if (!shopData) {
      return res.status(404).json({
        success: false,
        error: 'Shop not found. Please install the app first.',
      });
    }

    res.json({
      success: true,
      data: shopData.getPublicMessage(),
    });
  } catch (error) {
    console.error('Get message error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch message.',
    });
  }
};


const saveMessage = async (req, res) => {
  try {
    const shop = req.shopDomain || req.session?.shop;
    const {
      title,
      subtitle,
      customContent,
      isEnabled,
      backgroundColor,
      textColor,
    } = req.body;

    if (!shop) {
      return res.status(400).json({
        success: false,
        error: 'Shop domain is required.',
      });
    }

    if (title && title.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Title must be 100 characters or less.',
      });
    }

    if (subtitle && subtitle.length > 500) {
      return res.status(400).json({
        success: false,
        error: 'Subtitle must be 500 characters or less.',
      });
    }

    const shopData = await Shop.findOne({ shop: shop.toLowerCase() });
    
    if (!shopData) {
      return res.status(404).json({
        success: false,
        error: 'Shop not found. Please install the app first.',
      });
    }

    if (title !== undefined) shopData.postPurchaseMessage.title = title;
    if (subtitle !== undefined) shopData.postPurchaseMessage.subtitle = subtitle;
    if (customContent !== undefined) shopData.postPurchaseMessage.customContent = customContent;
    if (isEnabled !== undefined) shopData.postPurchaseMessage.isEnabled = isEnabled;
    if (backgroundColor !== undefined) shopData.postPurchaseMessage.backgroundColor = backgroundColor;
    if (textColor !== undefined) shopData.postPurchaseMessage.textColor = textColor;

    await shopData.save();

    res.json({
      success: true,
      message: 'Post-purchase message saved successfully.',
      data: shopData.getPublicMessage(),
    });
  } catch (error) {
    console.error('Save message error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save message.',
    });
  }
};


const upsertShop = async (shop, accessToken, scopes = '') => {
  try {
    const shopData = await Shop.findOneAndUpdate(
      { shop: shop.toLowerCase() },
      {
        shop: shop.toLowerCase(),
        accessToken,
        scopes,
        isActive: true,
        updatedAt: new Date(),
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );

    return shopData;
  } catch (error) {
    console.error('Upsert shop error:', error);
    throw error;
  }
};


const deactivateShop = async (shop) => {
  try {
    await Shop.findOneAndUpdate(
      { shop: shop.toLowerCase() },
      {
        isActive: false,
        accessToken: '', 
        updatedAt: new Date(),
      }
    );
    console.log(`Shop ${shop} deactivated successfully.`);
  } catch (error) {
    console.error('Deactivate shop error:', error);
    throw error;
  }
};


const getShop = async (shop) => {
  return Shop.findByShop(shop);
};

module.exports = {
  getMessage,
  saveMessage,
  upsertShop,
  deactivateShop,
  getShop,
};
