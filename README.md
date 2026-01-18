# 🛒 Shopify Post-Purchase App

A full-stack Shopify application that enables merchants to display customizable thank-you messages to customers immediately after they complete their checkout.

## ✨ Features

- **Custom Messages** - Create personalized post-purchase thank-you messages
- **Live Preview** - See exactly how your message will appear to customers
- **Color Customization** - Match your brand with custom background and text colors
- **Easy Toggle** - Enable or disable messages with one click
- **Secure OAuth** - Industry-standard Shopify OAuth 2.0 authentication
- **Webhook Support** - Automatic cleanup when app is uninstalled
- **Responsive Design** - Works perfectly on all devices

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Frontend | React 18, Vite |
| UI Library | Shopify Polaris |
| Authentication | Shopify OAuth 2.0 |
| Extension | Shopify Checkout UI Extensions |

## 📁 Project Structure

```
shopify-post-purchase-app/
│
├── server/                          # Backend API
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   └── shopify.js              # Shopify OAuth helpers
│   │
│   ├── controllers/
│   │   └── shopController.js       # Business logic
│   │
│   ├── middlewares/
│   │   └── verifyShopifyAuth.js    # Authentication middleware
│   │
│   ├── models/
│   │   └── Shop.js                 # MongoDB schema
│   │
│   ├── routes/
│   │   ├── auth.js                 # OAuth endpoints
│   │   ├── shop.js                 # Message CRUD
│   │   └── webhooks.js             # Webhook handlers
│   │
│   ├── app.js                      # Express configuration
│   ├── index.js                    # Server entry point
│   ├── package.json
│   └── .env                        # Environment variables
│
├── web/                             # Frontend React App
│   ├── src/
│   │   ├── components/
│   │   │   └── MessageForm.jsx     # Message editor component
│   │   │
│   │   ├── pages/
│   │   │   └── Home.jsx            # Main admin page
│   │   │
│   │   ├── services/
│   │   │   └── api.js              # Backend API client
│   │   │
│   │   ├── App.jsx                 # Root component
│   │   ├── index.jsx               # React entry point
│   │   ├── index.css               # Global styles
│   │   └── shopify.js              # App Bridge config
│   │
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── extensions/                      # Shopify Extensions
│   └── post-purchase/
│       ├── shopify.extension.toml  # Extension config
│       └── src/
│           └── index.jsx           # Post-purchase UI
│
├── .env.example                     # Environment template
├── shopify.app.toml                 # Shopify CLI config
├── package.json                     # Root scripts
└── README.md
```

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have:

- **Node.js** v18.0.0 or higher
- **MongoDB** (local installation or MongoDB Atlas)
- **Shopify Partner Account** ([Create one here](https://partners.shopify.com/))
- **ngrok** (for local development tunneling)

### Step 1: Clone & Install

```bash
cd shopify-post-purchase-app

cd server
npm install


cd ../web
npm install
```

### Step 2: Configure Environment

Create a `.env` file in the `server/` directory:

```env
# Shopify Credentials (from Partner Dashboard)
SHOPIFY_API_KEY=your_api_key_here
SHOPIFY_API_SECRET=your_api_secret_here

# OAuth Scopes
SCOPES=read_products,write_products,read_orders,write_orders

# App URLs (use ngrok for local dev)
HOST=https://your-subdomain.ngrok.io

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/shopify-post-purchase

# Server Config
PORT=3001
NODE_ENV=development

# Session Security
SESSION_SECRET=generate_a_random_32_char_string_here
```

### Step 3: Create Shopify App

1. Go to [Shopify Partner Dashboard](https://partners.shopify.com/)
2. Click **Apps** → **Create app**
3. Choose **Create app manually**
4. Copy the **API Key** and **API Secret** to your `.env` file
5. Set **App URL** to your ngrok URL
6. Add **Redirect URL**: `https://your-ngrok-url/api/auth/callback`

### Step 4: Start Development Servers

```bash
# Terminal 1 - Start Backend
cd server
npm run dev

# Terminal 2 - Start Frontend
cd web
npm run dev
```

🎉 Your app is now running!
- **Backend API**: http://localhost:3001
- **Frontend UI**: http://localhost:3000

## 📡 API Reference

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/auth?shop={domain}` | Initiates OAuth flow |
| `GET` | `/api/auth/callback` | OAuth callback handler |
| `GET` | `/api/auth/verify` | Check authentication status |

### Shop Messages

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/shop/message?shop={domain}` | Retrieve message settings |
| `POST` | `/api/shop/message` | Save message settings |
| `GET` | `/api/shop/info` | Get shop information |
| `GET` | `/api/shop/health` | Health check |

### Webhooks

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/webhooks` | Handle Shopify webhooks |

### Message Object Schema

```json
{
  "title": "Thank you for your purchase!",
  "subtitle": "We appreciate your business.",
  "customContent": "Use code THANKS10 for 10% off your next order!",
  "isEnabled": true,
  "backgroundColor": "#ffffff",
  "textColor": "#000000"
}
```

## 🧪 Testing

### Test Locally (Demo Mode)

1. Open http://localhost:3000
2. Enter any shop domain (e.g., `test-store.myshopify.com`)
3. Click **Connect**
4. Edit and save your message

### Test with Real Store

1. Start ngrok: `ngrok http 3001`
2. Update `.env` with ngrok URL
3. Install app on your development store
4. Test the complete OAuth flow

## 🔒 Security Features

- **HMAC Verification** - All webhooks are cryptographically verified
- **Session-based Auth** - Secure cookie-based sessions
- **CORS Protection** - Restricted to allowed origins
- **Input Validation** - All inputs are sanitized and validated

## 📝 Scripts Reference

### Backend (`server/`)

| Script | Command | Description |
|--------|---------|-------------|
| Development | `npm run dev` | Start with hot-reload (nodemon) |
| Production | `npm start` | Start production server |

### Frontend (`web/`)

| Script | Command | Description |
|--------|---------|-------------|
| Development | `npm run dev` | Start Vite dev server |
| Build | `npm run build` | Create production build |
| Preview | `npm run preview` | Preview production build |

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Ensure MongoDB is running:
- Local: mongod --dbpath /data/db
- Atlas: Check connection string and IP whitelist
```

### CORS Errors
```
Add frontend URL to CORS origins in server/app.js
```

### OAuth Redirect Issues
```
Verify redirect URL matches exactly in:
- .env file (HOST variable)
- Shopify Partner Dashboard
```

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

Built with ❤️ for Shopify Merchants
