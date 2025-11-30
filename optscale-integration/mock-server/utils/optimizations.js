const mockData = require('../data/mockData');

// Generate dynamic optimization overview data
function getOptimizationsOverview() {
  return {
    data: [
      {
        type: 'delete_idle_resources',
        status: 'available',
        total_count: Math.floor(Math.random() * 20) + 10,
        total_saving: (Math.random() * 2000 + 500).toFixed(2),
        cloud_accounts: ['aws-demo', 'azure-demo', 'gcp-demo']
      },
      {
        type: 'resize_resources',
        status: 'available',
        total_count: Math.floor(Math.random() * 15) + 5,
        total_saving: (Math.random() * 1500 + 300).toFixed(2),
        cloud_accounts: ['aws-demo', 'gcp-demo']
      },
      {
        type: 'ri_sp_recommendations',
        status: 'available',
        total_count: Math.floor(Math.random() * 10) + 3,
        total_saving: (Math.random() * 3000 + 1000).toFixed(2),
        cloud_accounts: ['aws-demo']
      }
    ]
  };
}

// Generate dynamic optimization breakdown data
function getOptimizationsBreakdown() {
  const recommendations = [];
  const types = ['delete_idle_resources', 'resize_resources', 'ri_sp_recommendations'];
  const priorities = ['low', 'medium', 'high'];
  const statuses = ['available', 'dismissed', 'applied'];
  
  for (let i = 0; i < 50; i++) {
    recommendations.push({
      id: `rec-${i + 1}`,
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
      title: `Recommendation ${i + 1}`,
      description: `This is a demo recommendation for type ${types[Math.floor(Math.random() * types.length)]}`,
      estimated_savings: (Math.random() * 1000 + 50).toFixed(2),
      cloud_account_id: ['aws-demo', 'azure-demo', 'gcp-demo'][Math.floor(Math.random() * 3)],
      resource_count: Math.floor(Math.random() * 10) + 1,
      created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  
  return { data: recommendations };
}

// Generate archived recommendations data
function getArchivedOptimizations(params) {
  const archived = [];
  
  for (let i = 0; i < 25; i++) {
    archived.push({
      id: `archived-rec-${i + 1}`,
      type: ['delete_idle_resources', 'resize_resources', 'ri_sp_recommendations'][Math.floor(Math.random() * 3)],
      status: 'archived',
      title: `Archived Recommendation ${i + 1}`,
      archived_at: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
      archived_reason: 'Applied',
      estimated_savings: (Math.random() * 500 + 100).toFixed(2),
      actual_savings: (Math.random() * 400 + 80).toFixed(2)
    });
  }
  
  return { data: archived };
}

module.exports = {
  getOptimizationsOverview,
  getOptimizationsBreakdown,
  getArchivedOptimizations
};