// Generate dynamic expenses data
function getExpensesData() {
  const pools = [
    { id: 'pool-1', name: 'Production', limit: 10000, color: '#1976d2' },
    { id: 'pool-2', name: 'Development', limit: 5000, color: '#388e3c' },
    { id: 'pool-3', name: 'Testing', limit: 2500, color: '#f57c00' },
    { id: 'pool-4', name: 'Staging', limit: 3000, color: '#7b1fa2' }
  ];

  const expenses = pools.map(pool => {
    const cost = Math.random() * pool.limit * 0.9;
    const percentage = (cost / pool.limit) * 100;
    const savings = Math.random() * cost * 0.1;
    
    return {
      pool_id: pool.id,
      pool_name: pool.name,
      cost: parseFloat(cost.toFixed(2)),
      limit: pool.limit,
      percentage: parseFloat(percentage.toFixed(1)),
      savings: parseFloat(savings.toFixed(2)),
      color: pool.color,
      children: generatePoolChildren(pool.id, pool.name)
    };
  });

  return { data: expenses };
}

function generatePoolChildren(poolId, poolName) {
  const childCount = Math.floor(Math.random() * 3) + 1;
  const children = [];
  
  for (let i = 0; i < childCount; i++) {
    const childCost = Math.random() * 5000;
    children.push({
      pool_id: `${poolId}-${i + 1}`,
      pool_name: `${poolName} - Sub ${i + 1}`,
      cost: parseFloat(childCost.toFixed(2)),
      percentage: parseFloat(((childCost / 10000) * 100).toFixed(1))
    });
  }
  
  return children;
}

// Generate region expenses data
function getRegionExpensesData() {
  const regions = [
    { name: 'us-east-1', cost: 8940.25, resource_count: 45 },
    { name: 'us-west-2', cost: 5670.80, resource_count: 32 },
    { name: 'eu-west-1', cost: 4230.50, resource_count: 28 },
    { name: 'ap-southeast-1', cost: 2890.15, resource_count: 18 },
    { name: 'ca-central-1', cost: 1890.75, resource_count: 12 }
  ];

  return {
    data: regions.map(region => ({
      ...region,
      average_cost_per_resource: parseFloat((region.cost / region.resource_count).toFixed(2))
    }))
  };
}

// Generate daily expenses breakdown
function generateDailyExpensesBreakdown() {
  const days = 30;
  const data = [];
  
  for (let i = 0; i < days; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const awsCost = Math.random() * 2000 + 500;
    const azureCost = Math.random() * 1000 + 300;
    const gcpCost = Math.random() * 800 + 200;
    
    data.push({
      date: date.toISOString().split('T')[0],
      breakdown: {
        aws: parseFloat(awsCost.toFixed(2)),
        azure: parseFloat(azureCost.toFixed(2)),
        gcp: parseFloat(gcpCost.toFixed(2))
      },
      total: parseFloat((awsCost + azureCost + gcpCost).toFixed(2))
    });
  }
  
  return { data: data.reverse() };
}

module.exports = {
  getExpensesData,
  getRegionExpensesData,
  generateDailyExpensesBreakdown
};