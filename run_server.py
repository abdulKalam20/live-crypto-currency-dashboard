#!/usr/bin/env python
"""
Run the backend server without reload to keep it alive
"""
import uvicorn

if __name__ == "__main__":
    uvicorn.run(
        "backend.app.main:app",
        host="0.0.0.0",
        port=8000,
        reload=False,  # Disable reload to prevent watching and restarting
        log_level="info"
    )
