const mongoose = require('mongoose');


const shopSchema = new mongoose.Schema({
  shop: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    index: true,
  },
  
  accessToken: {
    type: String,
    required: true,
  },
  
  scopes: {
    type: String,
    default: '',
  },
  
  postPurchaseMessage: {
    title: {
      type: String,
      default: 'Thank you for your purchase!',
      maxLength: 100,
    },
    subtitle: {
      type: String,
      default: 'We appreciate your business.',
      maxLength: 500,
    },
    customContent: {
      type: String,
      default: '',
      maxLength: 2000,
    },
    isEnabled: {
      type: Boolean,
      default: true,
    },
    backgroundColor: {
      type: String,
      default: '#ffffff',
    },
    textColor: {
      type: String,
      default: '#000000',
    },
  },
  
  isActive: {
    type: Boolean,
    default: true,
  },
  
  installedAt: {
    type: Date,
    default: Date.now,
  },
  
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

shopSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  next();
});

shopSchema.index({ shop: 1, isActive: 1 });

shopSchema.methods.getPublicMessage = function() {
  return {
    title: this.postPurchaseMessage.title,
    subtitle: this.postPurchaseMessage.subtitle,
    customContent: this.postPurchaseMessage.customContent,
    isEnabled: this.postPurchaseMessage.isEnabled,
    backgroundColor: this.postPurchaseMessage.backgroundColor,
    textColor: this.postPurchaseMessage.textColor,
  };
};

shopSchema.statics.findByShop = function(shop) {
  return this.findOne({ shop: shop.toLowerCase(), isActive: true });
};

const Shop = mongoose.model('Shop', shopSchema);

module.exports = Shop;
