// Generate K8s rightsizing recommendations
function getK8sRightsizingData() {
  const namespaces = ['production', 'staging', 'development', 'testing', 'monitoring'];
  const workloadTypes = ['Deployment', 'StatefulSet', 'DaemonSet'];
  const applications = ['web-app', 'api-service', 'database', 'redis', 'nginx', 'postgresql'];
  
  const data = [];
  const totalWorkloads = Math.floor(Math.random() * 30) + 15;
  
  for (let i = 0; i < totalWorkloads; i++) {
    const namespace = namespaces[Math.floor(Math.random() * namespaces.length)];
    const appName = applications[Math.floor(Math.random() * applications.length)];
    const workloadType = workloadTypes[Math.floor(Math.random() * workloadTypes.length)];
    
    const currentCpu = Math.floor(Math.random() * 2000) + 500; // 500m to 2500m
    const currentMemory = Math.floor(Math.random() * 8) + 2; // 2Gi to 10Gi
    const cpuUtilization = Math.random() * 50 + 10; // 10% to 60%
    const memoryUtilization = Math.random() * 60 + 20; // 20% to 80%
    
    const recommendedCpu = Math.floor(currentCpu * (cpuUtilization / 100) * 1.2);
    const recommendedMemory = Math.round(currentMemory * (memoryUtilization / 100) * 1.2);
    
    const currentCost = (currentCpu / 1000) * 0.05 + (currentMemory * 0.01); // Rough cost calculation
    const recommendedCost = (recommendedCpu / 1000) * 0.05 + (recommendedMemory * 0.01);
    const saving = currentCost - recommendedCost;
    
    data.push({
      namespace,
      workload_name: `${appName}-${workloadType.toLowerCase()}-${String(i + 1).padStart(2, '0')}`,
      workload_type: workloadType,
      current_cpu_request: `${currentCpu}m`,
      current_memory_request: `${currentMemory}Gi`,
      current_cpu_limit: `${Math.floor(currentCpu * 1.5)}m`,
      current_memory_limit: `${Math.floor(currentMemory * 1.5)}Gi`,
      recommended_cpu_request: `${recommendedCpu}m`,
      recommended_memory_request: `${recommendedMemory}Gi`,
      current_cost: parseFloat(currentCost.toFixed(2)),
      recommended_cost: parseFloat(recommendedCost.toFixed(2)),
      saving: parseFloat(saving.toFixed(2)),
      cpu_utilization: parseFloat(cpuUtilization.toFixed(1)),
      memory_utilization: parseFloat(memoryUtilization.toFixed(1)),
      pod_count: Math.floor(Math.random() * 5) + 1,
      created_at: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  
  return {
    data,
    meta: {
      total_count: data.length,
      namespaces: [...new Set(data.map(item => item.namespace))],
      total_saving: parseFloat(data.reduce((sum, item) => sum + item.saving, 0).toFixed(2))
    }
  };
}

module.exports = {
  getK8sRightsizingData
};