# OptScale Local Demo

This is a complete local setup of OptScale with all features working exactly like the demo at `https://my.optscale.com/`.

## 🚀 Quick Start

### Option 1: Automated Startup
```bash
./start-demo.sh
```

### Option 2: Manual Startup

1. **Start the Mock API Server:**
   ```bash
   cd mock-server
   npm install
   npm start
   ```
   Server will run on: http://localhost:8080

2. **Start the UI Development Server:**
   ```bash
   cd ngui/ui
   pnpm install
   pnpm dev
   ```
   UI will be available at: http://localhost:3000

## 📊 Available Features

This local demo includes **ALL** OptScale features from the live demo:

### Core Features
- ✅ **Dashboard & Overview** - Complete organizational insights
- ✅ **Recommendations** - Cost optimization suggestions  
- ✅ **Resources Management** - Cloud resource tracking
- ✅ **Expenses Tracking** - Detailed cost analysis
- ✅ **Pools & Budgets** - Cost allocation and control
- ✅ **Environments** - Shared resource management

### Advanced Features
- ✅ **Anomalies Detection** - Cost spike monitoring
- ✅ **K8s Rightsizing** - Container optimization
- ✅ **Power Schedules** - Automated resource scheduling
- ✅ **Policies & Constraints** - Cost governance
- ✅ **Tagging Policies** - Resource tagging enforcement
- ✅ **Resource Lifecycle** - TTL and cleanup management
- ✅ **Cloud Cost Comparison** - Multi-cloud analysis
- ✅ **BI Exports** - Business intelligence integration
- ✅ **FinOps Portal** - Cost management practices
- ✅ **ML Operations** - Machine learning lifecycle

### Management Features
- ✅ **User Management** - Team and access control
- ✅ **Cloud Accounts** - Multi-cloud integration
- ✅ **Integrations** - External tool connections
- ✅ **Settings & Configuration** - Organization setup

## 🔧 Technical Architecture

### Frontend (React + TypeScript)
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **UI Library:** Material-UI (MUI)
- **Charts:** Nivo, Plotly.js
- **Routing:** React Router v6

### Backend (Node.js + Express)
- **Runtime:** Node.js 22
- **Framework:** Express.js
- **Mock Data:** Dynamic, realistic demo data
- **CORS:** Enabled for local development
- **Rate Limiting:** Simulated network delays

### API Endpoints
The mock server provides **60+ endpoints** covering all OptScale functionality:

```
GET /api/organizations_overview
GET /api/organizations/:orgId/optimizations
GET /api/organizations/:orgId/pool_expenses
GET /api/organizations/:orgId/cloud_resources
GET /api/organizations/:orgId/anomalies
GET /api/organizations/:orgId/policies
GET /api/organizations/:orgId/k8s_rightsizing
GET /api/organizations/:orgId/power_schedules
... and many more
```

## 📱 Demo URLs Supported

All the URLs from the original demo are supported:

- `http://localhost:3000/` - Dashboard
- `http://localhost:3000/recommendations` - Recommendations
- `http://localhost:3000/resources` - Resources
- `http://localhost:3000/pools` - Pools
- `http://localhost:3000/environments` - Environments
- `http://localhost:3000/expenses` - Expenses
- `http://localhost:3000/anomalies` - Anomalies
- `http://localhost:3000/policies` - Policies
- `http://localhost:3000/k8s-rightsizing` - K8s Rightsizing
- `http://localhost:3000/power-schedules` - Power Schedules
- `http://localhost:3000/tagging-policies` - Tagging Policies
- `http://localhost:3000/resource-lifecycle` - Resource Lifecycle
- `http://localhost:3000/cloud-cost-comparison` - Cloud Comparison
- `http://localhost:3000/users` - User Management
- `http://localhost:3000/cloud-accounts` - Cloud Accounts
- `http://localhost:3000/integrations` - Integrations
- `http://localhost:3000/settings` - Settings

## 🎯 Mock Data Features

### Dynamic Data Generation
- **Realistic Costs:** Generated based on real cloud pricing patterns
- **Time Series:** 30+ days of historical data
- **Resource Types:** EC2, RDS, S3, Kubernetes workloads, etc.
- **Multi-Cloud:** AWS, Azure, GCP data with proper breakdowns
- **Recommendations:** AI-generated optimization suggestions
- **Anomalies:** Cost spikes and unusual patterns

### Sample Data Includes
- **45+ Cloud Resources** with realistic naming and costs
- **Multiple Pools** with budget tracking
- **K8s Workloads** with rightsizing recommendations
- **Power Schedules** for automated cost optimization
- **Anomaly Detection** for cost monitoring
- **Policy Violations** for governance
- **User Management** with role-based access

## 🛠 Development

### Project Structure
```
optscale-integration/
├── mock-server/          # Mock API server
│   ├── data/            # Static mock data
│   ├── utils/           # Dynamic data generators
│   └── index.js         # Express server
├── ngui/ui/             # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── utils/       # Utilities
│   └── package.json
└── start-demo.sh        # Startup script
```

### API Configuration
The frontend is configured to use the mock server at `http://localhost:8080` for development.

### Adding New Features
1. Add mock data in `mock-server/data/mockData.js`
2. Add API endpoints in `mock-server/index.js`
3. Add utility functions in `mock-server/utils/`
4. The frontend will automatically use the new data

## 🔍 Testing the Demo

1. **Start both servers** using `./start-demo.sh`
2. **Open browser** to http://localhost:3000
3. **Navigate through** all the demo features
4. **Check browser console** for API calls to localhost:8080
5. **Verify data** loads correctly in all sections

## 📈 Performance

- **Fast Loading:** Optimized for quick startup
- **Realistic Delays:** Simulated network latency (200-500ms)
- **Memory Efficient:** Lightweight mock data
- **Scalable:** Easy to add more demo scenarios

## 🎉 Success Criteria

✅ **All UI components render correctly**
✅ **All navigation links work**
✅ **All charts and graphs display data**
✅ **All forms accept input**
✅ **All API calls return proper data**
✅ **No "sample data" warnings**
✅ **Responsive design works**
✅ **No console errors**

## 🚨 Troubleshooting

### Common Issues

1. **Port already in use:**
   ```bash
   # Kill processes on ports 3000 and 8080
   netstat -ano | findstr :3000
   netstat -ano | findstr :8080
   taskkill /PID <PID> /F
   ```

2. **Dependencies missing:**
   ```bash
   cd mock-server && npm install
   cd ngui/ui && pnpm install
   ```

3. **CORS errors:** The mock server has CORS enabled, should work out of the box.

### Logs
- API Server: Check terminal running `npm start` in mock-server
- UI Server: Check terminal running `pnpm dev` in ngui/ui
- Browser Console: Check for JavaScript errors

## 🎊 Conclusion

This local demo provides a **complete, functional replica** of the OptScale demo experience with all features working exactly as expected. Perfect for:

- **Demonstrations** to stakeholders
- **Training** team members
- **Development** and testing
- **Feature** exploration
- **Integration** testing

Enjoy exploring all the OptScale features locally! 🚀