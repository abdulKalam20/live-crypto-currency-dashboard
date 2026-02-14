/**
 * Live Crypto Dashboard - React Component
 * Connects to FastAPI WebSocket backend at ws://127.0.0.1:8000/ws/prices
 * Displays real-time cryptocurrency prices (Bitcoin, Ethereum, Cardano)
 * 
 * Features:
 * - WebSocket connection with automatic reconnection
 * - Live price updates every 5 seconds
 * - Handles connection losses gracefully
 * - Displays market cap and 24h volume
 * - Shows connection status and last update time
 */

import { useEffect, useState } from "react";

function Dashboard() {
  const [cryptoPrices, setCryptoPrices] = useState([]);
  const [status, setStatus] = useState("Connecting...");
  const [currency, setCurrency] = useState("USD");

  useEffect(() => {
    let ws = null;
    let reconnectTimer = null;
    let reconnectAttempts = 0;
    const MAX_RECONNECT_ATTEMPTS = 10;

    const connect = () => {
      try {
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsUrl = `${protocol}//localhost:8000/ws/prices`;

        console.log(`🔌 Connecting to WebSocket: ${wsUrl}`);
        setStatus("🔌 Connecting...");

        ws = new WebSocket(wsUrl);

        ws.onopen = () => {
          console.log("✅ WebSocket connection established");
          setStatus("✅ Connected");
          reconnectAttempts = 0;
        };

        ws.onmessage = (event) => {
          try {
            const message = JSON.parse(event.data);

            if (message.type === "ping" || message.type === "pong") {
              return;
            }

            if (message.status === "success" && message.data && Array.isArray(message.data)) {
              console.log(`📊 Received ${message.data.length} price updates`);
              setCryptoPrices(message.data);
              setStatus("✅ Live");
            }
          } catch (error) {
            console.error("❌ Error parsing WebSocket message:", error);
          }
        };

        ws.onerror = (error) => {
          console.error("❌ WebSocket error:", error);
          setStatus("❌ Connection Error");
        };

        ws.onclose = () => {
          console.log("⚠️ WebSocket disconnected");
          setStatus("⚠️ Disconnected");

          if (reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
            reconnectAttempts++;
            const delay = Math.min(1000 * Math.pow(2, reconnectAttempts - 1), 30000);
            console.log(`🔄 Reconnecting in ${delay / 1000}s... (Attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})`);
            reconnectTimer = setTimeout(connect, delay);
          } else {
            console.error("❌ Max reconnection attempts reached");
            setStatus("❌ Connection Failed - Max Attempts Reached");
          }
        };
      } catch (error) {
        console.error("❌ WebSocket connection error:", error);
        setStatus("❌ Error");
      }
    };

    connect();

    return () => {
      if (ws) ws.close();
      if (reconnectTimer) clearTimeout(reconnectTimer);
    };
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard">
        
        <div className="dashboard-header">
          <img
            src="https://cryptologos.cc/logos/bitcoin-btc-logo.png"
            alt="Bitcoin"
          />
          <div>
            <div className="dashboard-title">Live Crypto Dashboard</div>
            <div className="dashboard-subtitle">
              Real-time prices via WebSocket
            </div>
          </div>
        </div>

        <div className="status-bar">
          <strong>Status:</strong> {status}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => setCurrency('USD')} 
              style={{ 
                padding: '4px 8px', 
                background: currency === 'USD' ? '#fbbf24' : '#374151', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer' 
              }}
            >
              USD
            </button>
            <button 
              onClick={() => setCurrency('INR')} 
              style={{ 
                padding: '4px 8px', 
                background: currency === 'INR' ? '#fbbf24' : '#374151', 
                color: 'white', 
                border: 'none', 
                borderRadius: '4px', 
                cursor: 'pointer' 
              }}
            >
              INR
            </button>
          </div>
        </div>

        <div className="crypto-grid">
          {cryptoPrices.map((asset, i) => {
            const price = currency === 'USD' ? asset.price_usd : asset.price_inr;
            const symbol = currency === 'USD' ? '$' : '₹';
            return (
              <div className="crypto-card" key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3>{asset.name.toUpperCase()}</h3>
                  <span style={{ fontSize: '0.7rem', color: '#9ca3af', textTransform: 'uppercase' }}>{asset.type}</span>
                </div>
                <div className="crypto-price">
                  {symbol}{price.toLocaleString()}
                </div>
                <div className="muted">
                  Updated: {new Date(asset.timestamp).toLocaleTimeString()}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

