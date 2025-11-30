// Generate dynamic cloud resources data
function getCloudResourcesData() {
  const resourceTypes = ['Instance', 'Volume', 'Database', 'LoadBalancer', 'Bucket'];
  const cloudTypes = ['aws', 'azure', 'gcp'];
  const regions = ['us-east-1', 'us-west-2', 'eu-west-1', 'ap-southeast-1', 'ca-central-1'];
  const pools = ['pool-1', 'pool-2', 'pool-3', 'pool-4'];
  const owners = ['user-1', 'user-2', 'user-3', 'user-4', 'user-5'];
  const ownersName = ['John Doe', 'Jane Smith', 'Bob Wilson', 'Alice Johnson', 'Mike Brown'];
  const applications = ['WebApp', 'Database', 'Analytics', 'API', 'Storage'];
  const environments = ['Production', 'Development', 'Testing', 'Staging'];
  
  const resources = [];
  const totalResources = Math.floor(Math.random() * 100) + 50;
  
  for (let i = 0; i < totalResources; i++) {
    const ownerIndex = Math.floor(Math.random() * owners.length);
    const appIndex = Math.floor(Math.random() * applications.length);
    const envIndex = Math.floor(Math.random() * environments.length);
    
    const resourceId = generateResourceId();
    const cost = Math.random() * 500 + 10;
    const daysSinceCreation = Math.floor(Math.random() * 365) + 1;
    const daysSinceLastSeen = Math.floor(Math.random() * 30);
    
    resources.push({
      cloud_resource_id: resourceId,
      name: `${applications[appIndex].toLowerCase()}-${resourceTypes[Math.floor(Math.random() * resourceTypes.length)].toLowerCase()}-${String(i + 1).padStart(3, '0')}`,
      cloud_type: cloudTypes[Math.floor(Math.random() * cloudTypes.length)],
      resource_type: resourceTypes[Math.floor(Math.random() * resourceTypes.length)],
      region: regions[Math.floor(Math.random() * regions.length)],
      pool_id: pools[Math.floor(Math.random() * pools.length)],
      pool_name: `Pool ${Math.floor(Math.random() * 4) + 1}`,
      owner_id: owners[ownerIndex],
      owner_name: ownersName[ownerIndex],
      cost: parseFloat(cost.toFixed(2)),
      last_seen: new Date(Date.now() - daysSinceLastSeen * 24 * 60 * 60 * 1000).toISOString(),
      first_seen: new Date(Date.now() - daysSinceCreation * 24 * 60 * 60 * 1000).toISOString(),
      tags: {
        Environment: environments[envIndex],
        Application: applications[appIndex],
        Team: ['Platform', 'Data', 'Frontend', 'Backend', 'DevOps'][Math.floor(Math.random() * 5)],
        Project: ['Alpha', 'Beta', 'Gamma', 'Delta'][Math.floor(Math.random() * 4)]
      },
      optimization_saving_potential: Math.random() * cost * 0.3,
      optimization_status: Math.random() > 0.6 ? 'available' : 'none',
      discovered_at: new Date(Date.now() - daysSinceCreation * 24 * 60 * 60 * 1000).toISOString(),
      cloud_account_id: `${cloudTypes[Math.floor(Math.random() * cloudTypes.length)]}-demo`,
      cloud_account_name: `${cloudTypes[Math.floor(Math.random() * cloudTypes.length)].toUpperCase()} Demo Account`
    });
  }
  
  return {
    data: resources,
    meta: {
      total_count: resources.length,
      limit: 50,
      offset: 0
    }
  };
}

function generateResourceId() {
  const prefixes = ['i-', 'vol-', 'db-', 'lb-', 'bucket-'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  
  if (prefix === 'i-') {
    return prefix + Math.random().toString(16).substr(2, 17);
  } else if (prefix === 'vol-') {
    return prefix + Math.random().toString(16).substr(2, 16);
  } else if (prefix === 'db-') {
    return prefix + Math.random().toString(16).substr(2, 12);
  } else if (prefix === 'lb-') {
    return prefix + Math.random().toString(16).substr(2, 13);
  } else {
    return prefix + Math.random().toString(16).substr(2, 15);
  }
}

// Generate resource details
function getResourceDetails(resourceId) {
  return {
    data: {
      cloud_resource_id: resourceId,
      name: `resource-${resourceId}`,
      cloud_type: 'aws',
      resource_type: 'Instance',
      region: 'us-east-1',
      pool_id: 'pool-1',
      pool_name: 'Production',
      owner_id: 'user-1',
      owner_name: 'John Doe',
      cost: 245.50,
      tags: {
        Environment: 'Production',
        Application: 'WebApp',
        Team: 'Platform'
      },
      specifications: {
        cpu: '4 vCPU',
        memory: '8 GiB',
        storage: '100 GiB',
        network: 'Up to 10 Gbps'
      },
      optimization_recommendations: [
        {
          type: 'resize',
          description: 'Consider using a smaller instance type',
          estimated_savings: 75.25
        }
      ]
    }
  };
}

// Generate resource metrics
function getResourceMetrics(resourceId) {
  const data = [];
  const now = Date.now();
  
  for (let i = 0; i < 24; i++) {
    const timestamp = new Date(now - i * 60 * 60 * 1000).toISOString();
    data.push({
      timestamp,
      cpu_utilization: Math.random() * 100,
      memory_utilization: Math.random() * 100,
      network_in: Math.random() * 1000,
      network_out: Math.random() * 500
    });
  }
  
  return { data: data.reverse() };
}

module.exports = {
  getCloudResourcesData,
  getResourceDetails,
  getResourceMetrics
};