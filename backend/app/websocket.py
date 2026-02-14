from fastapi import APIRouter, WebSocket
import asyncio, json

router = APIRouter()
connections = []

@router.websocket("/ws/prices")
async def websocket_endpoint(ws: WebSocket):
    await ws.accept()
    connections.append(ws)
    try:
        while True:
            # Example: simulate price data
            price_data = {"symbol": "BTC", "price": 27450.12, "timestamp": "2026-01-24T10:30:00Z"}
            for connection in connections:
                await connection.send_text(json.dumps(price_data))
            await asyncio.sleep(5)
    except:
        connections.remove(ws)
