#!/bin/bash

echo "🚀 Starting OptScale Local Demo Setup"
echo "=================================="

# Function to cleanup on exit
cleanup() {
    echo "🛑 Shutting down servers..."
    kill $(jobs -p) 2>/dev/null || true
    exit
}

trap cleanup SIGINT SIGTERM

echo "📦 Installing dependencies..."
cd mock-server && npm install && cd ..

echo "🔧 Starting Mock API Server on port 8080..."
cd mock-server && npm start &
API_PID=$!

# Wait for API server to start
sleep 3

echo "⚡ Starting UI Development Server on port 3000..."
cd ../ngui/ui && pnpm dev --port 3000 --host 0.0.0.0 &
UI_PID=$!

echo ""
echo "✅ OptScale Demo is now running!"
echo "🌐 UI: http://localhost:3000"
echo "🔌 API: http://localhost:8080"
echo ""
echo "📊 Available Demo Features:"
echo "   • Dashboard & Overview"
echo "   • Recommendations"
echo "   • Resources & Expenses"
echo "   • Pools & Budgets"
echo "   • Policies & Constraints"
echo "   • Anomalies Detection"
echo "   • K8s Rightsizing"
echo "   • Power Schedules"
echo "   • Cloud Cost Comparison"
echo "   • Tagging Policies"
echo "   • Resource Lifecycle"
echo "   • And more..."
echo ""
echo "Press Ctrl+C to stop all servers"

# Wait for both processes
wait $API_PID $UI_PID