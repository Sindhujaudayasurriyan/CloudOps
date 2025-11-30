const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data imports
const mockData = require('./data/mockData');
const { getOptimizationsOverview, getOptimizationsBreakdown, getArchivedOptimizations } = require('./utils/optimizations');
const { getExpensesData, getRegionExpensesData, generateDailyExpensesBreakdown } = require('./utils/expenses');
const { getCloudResourcesData, getResourceDetails, getResourceMetrics } = require('./utils/resources');
const { getK8sRightsizingData } = require('./utils/k8sRightsizing');
const { getPowerSchedulesData } = require('./utils/powerSchedules');

// Helper function to simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Middleware for logging requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Organizations overview
app.get('/api/organizations_overview', async (req, res) => {
  await delay(300);
  res.json(mockData.organizationsOverview);
});

app.get('/api/organizations/:orgId/options', async (req, res) => {
  await delay(200);
  res.json({
    data: {
      organization_id: req.params.orgId,
      recommendations: {
        delete_idle_resources: { active: true, threshold_days: 30 },
        resize_resources: { active: true, utilization_threshold: 20 },
        ri_sp_recommendations: { active: true, coverage_threshold: 80 }
      },
      budget_alerts: {
        enabled: true,
        threshold_percentage: 80,
        notification_email: 'admin@demo.com'
      }
    }
  });
});

app.get('/api/organizations/:orgId/available_filters', async (req, res) => {
  await delay(200);
  res.json({
    data: {
      pools: [
        { id: 'pool-1', name: 'Production' },
        { id: 'pool-2', name: 'Development' },
        { id: 'pool-3', name: 'Testing' }
      ],
      cloud_accounts: [
        { id: 'aws-demo', name: 'AWS Demo Account', type: 'aws' },
        { id: 'azure-demo', name: 'Azure Demo Account', type: 'azure' },
        { id: 'gcp-demo', name: 'GCP Demo Account', type: 'gcp' }
      ],
      regions: [
        { name: 'us-east-1', cloud_type: 'aws' },
        { name: 'us-west-2', cloud_type: 'aws' },
        { name: 'northeurope', cloud_type: 'azure' }
      ]
    }
  });
});

// Optimizations endpoints
app.get('/api/organizations/:orgId/optimizations', async (req, res) => {
  await delay(300);
  const { limit = 3, overview = false } = req.query;
  
  if (overview === 'true') {
    res.json(getOptimizationsOverview());
  } else {
    res.json(getOptimizationsBreakdown());
  }
});

app.get('/api/organizations/:orgId/archived_recommendations_count', async (req, res) => {
  await delay(300);
  res.json({
    data: {
      total_count: 145,
      breakdown: {
        delete_idle_resources: 67,
        resize_resources: 45,
        ri_sp_recommendations: 33
      }
    }
  });
});

app.get('/api/organizations/:orgId/breakdown_archived_recommendations', async (req, res) => {
  await delay(300);
  res.json(getArchivedOptimizations(req.params));
});

// Expenses endpoints
app.get('/api/organizations/:orgId/pool_expenses', async (req, res) => {
  await delay(400);
  res.json(getExpensesData());
});

app.get('/api/organizations/:orgId/clean_expenses', async (req, res) => {
  await delay(400);
  res.json(generateDailyExpensesBreakdown());
});

app.get('/api/organizations/:orgId/summary_expenses', async (req, res) => {
  await delay(400);
  res.json({
    data: {
      total_current_month: 15420.50,
      total_previous_month: 14890.30,
      total_change: 530.20,
      total_change_percentage: 3.6,
      breakdown: {
        aws: 8940.25,
        azure: 4230.80,
        gcp: 2249.45
      }
    }
  });
});

app.get('/api/organizations/:orgId/region_expenses', async (req, res) => {
  await delay(300);
  res.json(getRegionExpensesData());
});

app.get('/api/organizations/:orgId/breakdown_expenses', async (req, res) => {
  await delay(400);
  res.json(generateDailyExpensesBreakdown());
});

// Resources endpoints
app.get('/api/organizations/:orgId/cloud_resources', async (req, res) => {
  await delay(500);
  res.json(getCloudResourcesData());
});

app.get('/api/cloud_resources/:resourceId', async (req, res) => {
  await delay(300);
  res.json(getResourceDetails(req.params.resourceId));
});

app.get('/api/cloud_resources/:resourceId/metrics', async (req, res) => {
  await delay(300);
  res.json(getResourceMetrics(req.params.resourceId));
});

app.get('/api/cloud_resources/:resourceId/limit_hits', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'limit-hit-1',
        constraint_type: 'TTL',
        hit_at: '2024-11-29T10:30:00Z',
        limit_value: '30 days',
        resource_id: req.params.resourceId
      }
    ]
  });
});

// Additional mock endpoints for complete OptScale demo
app.get('/api/organizations/:orgId/resources_count', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        resource_type: 'Instance',
        count: 45,
        cost: 8940.25
      },
      {
        resource_type: 'Volume',
        count: 67,
        cost: 1234.50
      },
      {
        resource_type: 'Database',
        count: 12,
        cost: 3245.75
      }
    ]
  });
});

app.get('/api/organizations/:orgId/breakdown_tags', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      { tag: 'Environment:Production', count: 45, cost: 12340.50 },
      { tag: 'Environment:Development', count: 23, cost: 2340.80 },
      { tag: 'Team:Platform', count: 34, cost: 5670.25 },
      { tag: 'Team:Data', count: 18, cost: 3456.90 }
    ]
  });
});

app.get('/api/organizations/:orgId/available_employees', async (req, res) => {
  await delay(200);
  res.json({
    data: [
      { id: 'user-1', name: 'John Doe', email: 'john.doe@demo.com' },
      { id: 'user-2', name: 'Jane Smith', email: 'jane.smith@demo.com' },
      { id: 'user-3', name: 'Bob Wilson', email: 'bob.wilson@demo.com' }
    ]
  });
});

app.get('/api/organizations/:orgId/filters', async (req, res) => {
  await delay(200);
  res.json({
    data: {
      pools: ['pool-1', 'pool-2', 'pool-3'],
      owners: ['user-1', 'user-2', 'user-3'],
      regions: ['us-east-1', 'us-west-2', 'eu-west-1'],
      resource_types: ['Instance', 'Volume', 'Database']
    }
  });
});

// Anomalies endpoint
app.get('/api/organizations/:orgId/anomalies', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'anomaly-1',
        name: 'Unusual spike in EC2 costs',
        description: 'EC2 costs increased by 250% in the last 24 hours',
        severity: 'high',
        status: 'open',
        created_at: '2024-11-30T10:00:00Z',
        resource_type: 'Instance',
        cloud_account_id: 'aws-demo',
        estimated_impact: 1250.00
      },
      {
        id: 'anomaly-2',
        name: 'High database connection count',
        description: 'RDS connection count exceeded normal threshold',
        severity: 'medium',
        status: 'investigating',
        created_at: '2024-11-29T15:30:00Z',
        resource_type: 'Database',
        cloud_account_id: 'aws-demo',
        estimated_impact: 0
      }
    ]
  });
});

// Policies endpoint
app.get('/api/organizations/:orgId/policies', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'policy-1',
        name: 'Production Budget Limit',
        type: 'budget',
        limit: 15000.00,
        active: true,
        current_spend: 8940.25,
        percentage: 59.6,
        created_at: '2024-01-01T00:00:00Z'
      },
      {
        id: 'policy-2',
        name: 'Development Cost Alert',
        type: 'alert',
        threshold: 5000.00,
        active: true,
        created_at: '2024-01-15T00:00:00Z'
      }
    ]
  });
});

// Tagging policies endpoint
app.get('/api/organizations/:orgId/tagging_policies', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'tag-policy-1',
        name: 'Required Resource Tags',
        description: 'All resources must have Environment and Owner tags',
        active: true,
        required_tags: ['Environment', 'Owner', 'Application'],
        violation_count: 12,
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

// Resource lifecycle endpoint
app.get('/api/organizations/:orgId/resource_lifecycle', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        resource_id: 'i-1234567890abcdef0',
        resource_name: 'old-dev-instance',
        lifecycle_stage: 'idle',
        days_inactive: 45,
        estimated_savings: 125.50,
        recommendation: 'Consider termination'
      }
    ]
  });
});

// Cloud cost comparison endpoint
app.get('/api/organizations/:orgId/cloud_cost_comparison', async (req, res) => {
  await delay(400);
  res.json({
    data: {
      current_month: {
        aws: 8940.25,
        azure: 4230.80,
        gcp: 2249.45
      },
      previous_month: {
        aws: 8670.50,
        azure: 3980.20,
        gcp: 2239.60
      },
      comparison: {
        aws_change: 269.75,
        azure_change: 250.60,
        gcp_change: 9.85
      }
    }
  });
});

// BI exports endpoint
app.get('/api/organizations/:orgId/bi_exports', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'bi-export-1',
        name: 'Monthly Cost Report',
        type: 'expenses',
        frequency: 'monthly',
        active: true,
        last_export: '2024-11-01T00:00:00Z',
        target_storage: 's3://demo-reports/'
      }
    ]
  });
});

// Layouts endpoint
app.get('/api/organizations/:orgId/layouts', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'layout-1',
        name: 'Default Dashboard',
        type: 'dashboard',
        shared: false,
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

// FinOps checklist endpoint
app.get('/api/organizations/:orgId/finops_checklist', async (req, res) => {
  await delay(200);
  res.json({
    data: {
      cost_allocation: { completed: true, score: 100 },
      showback: { completed: false, score: 0 },
      chargeback: { completed: false, score: 0 },
      budget_management: { completed: true, score: 80 },
      cost_optimization: { completed: true, score: 90 }
    }
  });
});

// Pools endpoints
app.get('/api/organizations/:orgId/pools', async (req, res) => {
  await delay(300);
  res.json(mockData.pools);
});

app.get('/api/pools/:poolId', async (req, res) => {
  await delay(300);
  res.json({
    data: {
      id: req.params.poolId,
      name: `Pool ${req.params.poolId.slice(-1)}`,
      cost: Math.random() * 10000,
      limit: 10000,
      percentage: Math.random() * 100,
      resource_count: Math.floor(Math.random() * 50) + 10,
      employee_count: Math.floor(Math.random() * 10) + 1
    }
  });
});

app.get('/api/pools/:poolId/policies', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: `policy-${req.params.poolId}`,
        name: `${req.params.poolId} Budget Limit`,
        type: 'limit',
        limit: 5000.00,
        active: true,
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

// K8s rightsizing
app.get('/api/organizations/:orgId/k8s_rightsizing', async (req, res) => {
  await delay(400);
  res.json(getK8sRightsizingData());
});

// Power schedules
app.get('/api/organizations/:orgId/power_schedules', async (req, res) => {
  await delay(300);
  res.json(getPowerSchedulesData());
});

// Environment endpoints
app.get('/api/organizations/:orgId/shareable_resources', async (req, res) => {
  await delay(300);
  res.json(mockData.environments);
});

// Employees endpoints
app.get('/api/organizations/:orgId/employees', async (req, res) => {
  await delay(300);
  res.json(mockData.employees);
});

app.get('/api/organizations/:orgId/authorized_employees', async (req, res) => {
  await delay(200);
  res.json(mockData.employees);
});

// Policies and constraints
app.get('/api/organizations/:orgId/resource_policies', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'global-policy-1',
        name: 'Global Budget Limit',
        type: 'limit',
        limit: 50000.00,
        active: true,
        pool_id: null,
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

app.get('/api/organizations/:orgId/resource_constraints', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'constraint-1',
        resource_id: 'i-1234567890abcdef0',
        type: 'TTL',
        limit: '30 days',
        active: true,
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

// Assignment rules
app.get('/api/organizations/:orgId/rules', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'rule-1',
        name: 'Production Pool Assignment',
        active: true,
        pool_id: 'pool-1',
        conditions: [
          { tag_key: 'Environment', operator: 'equals', tag_value: 'Production' }
        ],
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  });
});

// Cloud accounts
app.get('/api/cloud_accounts/:cloudAccountId/expenses', async (req, res) => {
  await delay(400);
  res.json(getExpensesData());
});

app.get('/api/cloud_accounts/:cloudAccountId/nodes', async (req, res) => {
  await delay(300);
  res.json({
    data: [
      {
        id: 'node-1',
        name: 'Master Node',
        type: 'master',
        status: 'running',
        cost: 245.50
      },
      {
        id: 'node-2',
        name: 'Worker Node 1',
        type: 'worker',
        status: 'running',
        cost: 189.25
      }
    ]
  });
});

// ML endpoints (simplified for demo)
app.get('/api/organizations/:orgId/tasks', async (req, res) => {
  await delay(300);
  res.json({ data: [] });
});

app.get('/api/organizations/:orgId/datasets', async (req, res) => {
  await delay(300);
  res.json({ data: [] });
});

app.get('/api/organizations/:orgId/models', async (req, res) => {
  await delay(300);
  res.json({ data: [] });
});

app.get('/api/organizations/:orgId/metrics', async (req, res) => {
  await delay(300);
  res.json({ data: [] });
});

app.get('/api/organizations/:orgId/artifacts', async (req, res) => {
  await delay(300);
  res.json({ data: [] });
});

// Default fallback for any other API endpoint
app.get('/api/*', async (req, res) => {
  await delay(200);
  res.json({
    data: [],
    meta: {
      total_count: 0,
      limit: 50,
      offset: 0,
      message: 'Mock endpoint - returning empty data'
    }
  });
});

// Generic POST handlers (simulate successful operations)
app.post('/api/organizations/:orgId/pools', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-pool-id', ...req.body });
});

app.post('/api/organizations/:orgId/rules', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-rule-id', ...req.body });
});

app.post('/api/organizations/:orgId/cluster_types', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-cluster-type-id', ...req.body });
});

app.post('/api/organizations/:orgId/environment_resources', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-environment-id', ...req.body });
});

app.post('/api/organizations/:orgId/webhooks', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-webhook-id', ...req.body });
});

app.post('/api/organizations/:orgId/bi', async (req, res) => {
  await delay(500);
  res.status(201).json({ id: 'new-bi-export-id', ...req.body });
});

// Generic PATCH handlers
app.patch('/api/pools/:poolId', async (req, res) => {
  await delay(300);
  res.json({ id: req.params.poolId, ...req.body });
});

app.patch('/api/organizations/:orgId/options/:optionName', async (req, res) => {
  await delay(300);
  res.json({ name: req.params.optionName, value: req.body.value });
});

app.patch('/api/organizations/:orgId/rules/:ruleId', async (req, res) => {
  await delay(300);
  res.json({ id: req.params.ruleId, ...req.body });
});

app.patch('/api/cloud_resources/:resourceId', async (req, res) => {
  await delay(300);
  res.json({ id: req.params.resourceId, ...req.body });
});

// Generic DELETE handlers
app.delete('/api/pools/:poolId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

app.delete('/api/organizations/:orgId/rules/:ruleId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

app.delete('/api/organizations/:orgId/cluster_types/:clusterTypeId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

app.delete('/api/environment_resources/:environmentId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

app.delete('/api/webhooks/:webhookId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

app.delete('/api/bi/:biExportId', async (req, res) => {
  await delay(200);
  res.status(204).send();
});

// Static files for serving built UI
app.use(express.static(path.join(__dirname, '../ngui/ui/dist')));

// Catch all handler: send back React's index.html file for SPA routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../ngui/ui/dist/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Mock OptScale server running on http://localhost:${PORT}`);
  console.log(`📊 Mock data endpoints ready for all OptScale features`);
  console.log(`🔧 Supporting all demo URLs from OptScale`);
});

module.exports = app;