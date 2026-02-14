# Live Crypto Dashboard

A real-time cryptocurrency price dashboard built with **FastAPI** (backend) and **React** (frontend), featuring live WebSocket connections for instant price updates from CoinGecko API.

## Features

✨ **Real-Time Updates**: WebSocket-based live price streaming every 2 seconds
📊 **Multiple Cryptocurrencies**: Bitcoin, Ethereum, and Cardano
💰 **Comprehensive Data**: Current price, market cap, and 24h trading volume
🔄 **Automatic Reconnection**: Exponential backoff retry logic for failed connections
📡 **Fallback Support**: Mock data fallback when API is unavailable
🎨 **Modern UI**: Clean, responsive design with React and inline styles

## Project Structure

```
live-market-dashboard/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI server with WebSocket support
│   │   ├── models.py        # (Reserved for future use)
│   │   ├── schemas.py       # (Reserved for future use)
│   │   ├── crud.py          # (Reserved for future use)
│   │   ├── task.py          # (Reserved for future use)
│   │   └── websocket.py     # (Reserved for future use)
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx         # React entry point
│   │   ├── App.jsx          # Main App component
│   │   └── Dashboard.jsx    # Dashboard component
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── node_modules/
│
└── README.md

```

## Technologies Used

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **uvicorn**: ASGI server for running FastAPI
- **httpx**: Async HTTP client for CoinGecko API calls
- **python-multipart**: Multipart form data support
- **Python 3.14+**

### Frontend
- **React 19**: UI library
- **Vite**: Fast build tool and dev server
- **React Router DOM**: Routing support
- **Recharts**: Charting library (optional, for future enhancements)
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client (for future use)
- **Node.js 18+**

## Setup & Installation

### Prerequisites
- Python 3.14 or higher
- Node.js 18 or higher
- Git

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create virtual environment** (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Running the Project

### Start Backend Server

From the workspace root:
```bash
python -m uvicorn backend.app.main:app --reload --host 127.0.0.1 --port 8000
```

Or from the backend directory:
```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

**Output**:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

✅ Backend is ready at: `http://127.0.0.1:8000`
🔌 WebSocket endpoint: `ws://127.0.0.1:8000/ws/prices`

### Start Frontend Dev Server

From the frontend directory:
```bash
npm run dev
```

**Output**:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

✅ Frontend is ready at: `http://localhost:5173`

### Access the Dashboard

1. Open your browser
2. Navigate to `http://localhost:5173`
3. The dashboard will automatically connect to the backend WebSocket
4. Live prices will start streaming in real-time

## API Endpoints

### HTTP Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Health check and API information |
| `/api/status` | GET | Current server status and connection info |

### WebSocket Endpoint

| Endpoint | Description |
|----------|-------------|
| `/ws/prices` | Real-time cryptocurrency price stream |

**WebSocket Message Format**:
```json
{
  "status": "success",
  "source": "CoinGecko",
  "timestamp": 1705000000000,
  "data": [
    {
      "name": "bitcoin",
      "symbol": "BTC",
      "price": 42500,
      "market_cap": 835000000000,
      "volume_24h": 28000000000,
      "timestamp": 1705000000000
    },
    ...
  ]
}
```

## Configuration

### Backend Configuration

Edit `backend/app/main.py` to customize:

```python
COINGECKO_API_URL = "https://api.coingecko.com/api/v3/simple/price"
POLLING_INTERVAL = 25  # seconds - API fetch interval
BROADCAST_INTERVAL = 2  # seconds - WebSocket broadcast interval
CRYPTOCURRENCIES = ["bitcoin", "ethereum", "cardano"]  # Cryptocurrencies to track
VS_CURRENCY = "usd"  # Currency for prices
TIMEOUT = 10  # HTTP request timeout
```

### Frontend Configuration

Edit `frontend/src/Dashboard.jsx` to customize:

```javascript
const wsUrl = `${protocol}//127.0.0.1:8000/ws/prices`;  // Backend WebSocket URL
const MAX_RECONNECT_ATTEMPTS = 10;  // Max reconnection retries
```

## How It Works

### Backend Flow

1. **Startup**: Two async tasks are created:
   - `polling_task()`: Fetches prices from CoinGecko every 25 seconds
   - `broadcast_task()`: Broadcasts cached prices to clients every 2 seconds

2. **Polling**: Fetches cryptocurrency data via httpx.AsyncClient
   - Updates in-memory cache on success
   - Falls back to mock data if API fails
   - Continues serving cached data on repeated failures

3. **Broadcasting**: Sends formatted price data to all connected WebSocket clients
   - Only broadcasts cached data (doesn't poll)
   - Removes failed connections automatically

4. **Client Connection**: 
   - Accepts WebSocket connection
   - Sends initial price data if available
   - Keeps connection alive with keep-alive messages
   - Disconnects after 5-minute timeout

### Frontend Flow

1. **Component Mount**: Creates WebSocket connection to backend
2. **Connection Events**:
   - `onopen`: Connection established, status updated
   - `onmessage`: Receives and processes price data
   - `onerror`: Connection error handling
   - `onclose`: Automatic reconnection with exponential backoff

3. **Rendering**: Displays prices, market cap, and volume with formatted data
4. **Updates**: Re-renders when new price data arrives

## Troubleshooting

### Backend Issues

**Port Already in Use**:
```bash
# Find process using port 8000
netstat -ano | findstr :8000  # Windows
lsof -i :8000  # Mac/Linux

# Kill process or use different port:
python -m uvicorn backend.app.main:app --port 8001
```

**API Connection Failures**:
- Backend will automatically use mock data as fallback
- Check internet connection and CoinGecko API status
- Look for `⚠️ API failed` messages in logs

**CORS Errors**:
- CORS is enabled for all origins (`allow_origins=["*"]`)
- If issues persist, check browser console for detailed errors

### Frontend Issues

**WebSocket Connection Errors**:
- Ensure backend server is running on `127.0.0.1:8000`
- Check browser console (F12) for connection details
- Verify frontend is accessing correct backend URL

**No Data Appearing**:
- Open browser DevTools (F12) → Network → WS tab
- Check if WebSocket connection is established
- Look for incoming messages
- Check backend console for client connections

**Build Issues**:
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json  # Mac/Linux
rmdir /s node_modules & del package-lock.json  # Windows
npm install
npm run dev
```

## Development Commands

### Backend

```bash
# Run with auto-reload
python -m uvicorn backend.app.main:app --reload

# Run production server
python -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000

# Syntax check
python -m py_compile backend/app/main.py
```

### Frontend

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

### Backend Deployment

1. Install production ASGI server:
   ```bash
   pip install gunicorn
   ```

2. Run with Gunicorn:
   ```bash
   gunicorn -w 4 -k uvicorn.workers.UvicornWorker backend.app.main:app
   ```

3. Or use Docker:
   ```dockerfile
   FROM python:3.14
   WORKDIR /app
   COPY backend/requirements.txt .
   RUN pip install -r requirements.txt
   COPY backend/app ./app
   CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0"]
   ```

### Frontend Deployment

1. Build production bundle:
   ```bash
   cd frontend
   npm run build
   ```

2. Deploy `dist/` folder to static hosting (Vercel, Netlify, GitHub Pages, etc.)

3. Update WebSocket URL if backend is on different domain:
   ```javascript
   const wsUrl = `${protocol}//your-backend-domain.com/ws/prices`;
   ```

## Performance Notes

- **Polling Interval**: 25 seconds matches CoinGecko free tier rate limits
- **Broadcast Interval**: 2 seconds provides smooth real-time updates
- **WebSocket Keep-Alive**: 5-minute timeout prevents zombie connections
- **In-Memory Cache**: Eliminates redundant API calls
- **Async Operations**: All I/O is non-blocking for high concurrency

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review backend logs for errors (marked with ❌, ⚠️, ✅)
3. Open browser DevTools for frontend issues
4. Verify CoinGecko API availability

## Future Enhancements

- [ ] Add historical price charts using Recharts
- [ ] Implement database for price history
- [ ] Add more cryptocurrencies
- [ ] Price alerts and notifications
- [ ] User authentication
- [ ] Favorite cryptocurrencies
- [ ] Dark/Light theme toggle
- [ ] Mobile app version
