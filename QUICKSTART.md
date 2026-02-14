# 🚀 Quick Start Guide - Live Crypto Dashboard

## TL;DR - Get Running in 2 Minutes

### Terminal 1 - Start Backend
```bash
cd c:\vs program\live-market-dashboard
python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

### Terminal 2 - Start Frontend
```bash
cd c:\vs program\live-market-dashboard\frontend
npm run dev
```

### Open Browser
```
http://localhost:5173
```

✅ Done! You should see live cryptocurrency prices updating every 2 seconds.

---

## What's Running

| Service | URL | Purpose |
|---------|-----|---------|
| Backend API | http://127.0.0.1:8000 | FastAPI server |
| Backend WebSocket | ws://127.0.0.1:8000/ws/prices | Real-time price stream |
| Frontend | http://localhost:5173 | React dashboard |

---

## Verify Everything Works

### 1. Backend Health Check
```bash
curl http://127.0.0.1:8000
```

Expected response:
```json
{
  "message": "Live Crypto Dashboard Backend",
  "version": "1.0",
  "endpoint": "/ws/prices",
  "polling_interval": 25,
  "broadcast_interval": 2,
  "cryptocurrencies": ["bitcoin", "ethereum", "cardano"]
}
```

### 2. Backend Status
```bash
curl http://127.0.0.1:8000/api/status
```

Expected response:
```json
{
  "status": "running",
  "active_connections": 1,
  "last_price_update": 1705000000000,
  "data_source": "CoinGecko",
  "polling_interval": 25,
  "broadcast_interval": 2
}
```

### 3. Frontend Connection
- Open http://localhost:5173
- Check browser console (F12) for WebSocket connection
- Look for message: `✅ WebSocket connection established`

---

## Troubleshooting

### Backend won't start
- **Error**: `Address already in use`
  ```bash
  # Use different port
  python -m uvicorn backend.app.main:app --port 8001
  ```

- **Error**: `Module not found: fastapi`
  ```bash
  # Install dependencies
  cd c:\vs program\live-market-dashboard
  pip install -r backend/requirements.txt
  ```

### Frontend won't start
- **Error**: `Module not found: react`
  ```bash
  # Install dependencies
  cd c:\vs program\live-market-dashboard\frontend
  npm install
  ```

### No prices showing
1. Check backend console for `✅ Fetched prices from CoinGecko API`
2. Check browser console (F12) for errors
3. Verify backend URL in [Dashboard.jsx](frontend/src/Dashboard.jsx) line 39:
   ```javascript
   const wsUrl = `${protocol}//127.0.0.1:8000/ws/prices`;
   ```

### WebSocket connection fails
1. Ensure backend is running on port 8000
2. Check firewall isn't blocking port 8000
3. Try accessing http://127.0.0.1:8000 directly to verify backend is responding
4. Check browser DevTools Network tab for WebSocket connection details

---

## Project Files Overview

```
live-market-dashboard/
├── backend/
│   └── app/
│       └── main.py ...................... FastAPI + WebSocket server
└── frontend/
    ├── src/
    │   ├── main.jsx ..................... React entry point
    │   ├── App.jsx ...................... Main component
    │   ├── Dashboard.jsx ................ Price display & WebSocket logic
    │   └── index.css .................... Global styles
    ├── index.html ....................... HTML root
    ├── vite.config.js ................... Build config
    └── package.json ..................... NPM dependencies
```

---

## Environment Setup (Already Done)

✅ Backend dependencies installed (fastapi, uvicorn, httpx, python-multipart)
✅ Frontend dependencies installed (react, vite, tailwindcss, etc.)
✅ HTML structure fixed with proper DOCTYPE and head
✅ CSS styling configured
✅ All syntax verified

---

## Next Steps

1. **Explore the Dashboard**:
   - Watch live prices update every 2 seconds
   - View market cap and 24h trading volume
   - See connection status and data source

2. **Check the Code**:
   - [Backend main.py](../backend/app/main.py) - WebSocket server logic
   - [Dashboard.jsx](frontend/src/Dashboard.jsx) - Frontend connection logic

3. **Customize** (optional):
   - Edit [main.py](../backend/app/main.py) to add more cryptocurrencies
   - Edit [Dashboard.jsx](frontend/src/Dashboard.jsx) to customize UI colors

---

## Performance Info

- 🔄 Fetches prices every **25 seconds** (CoinGecko rate limit safe)
- 📡 Broadcasts to clients every **2 seconds** (smooth real-time updates)
- 💾 Uses in-memory cache to avoid redundant API calls
- 🔌 Keeps WebSocket connections alive with keep-alive messages
- ⚠️ Falls back to mock data if API is unavailable

---

## Keyboard Shortcuts in Dev Mode

- **F12** - Open browser DevTools (check console & network)
- **CTRL+C** - Stop backend or frontend server
- **r** - Reload frontend (in Vite dev console)

---

## Stop Services

### Stop Backend
```bash
# In backend terminal: press Ctrl+C
```

### Stop Frontend
```bash
# In frontend terminal: press Ctrl+C
```

---

## Need Help?

See [README.md](../README.md) for:
- Detailed setup instructions
- API documentation
- Configuration options
- Deployment guide
- Troubleshooting tips

Enjoy your Live Crypto Dashboard! 🚀
