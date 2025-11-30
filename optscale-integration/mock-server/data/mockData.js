// Comprehensive mock data for OptScale demo
const mockData = {
  // Organizations overview
  organizationsOverview: {
    data: [
      {
        id: 'demo-org-1',
        name: 'Demo Organization',
        created_at: '2024-01-01T00:00:00Z',
        employee_count: 45,
        cloud_account_count: 8,
        total_cost_current_month: 15420.50,
        total_cost_previous_month: 14890.30,
        total_saving_potential: 3200.75,
        unassigned_cost_current_month: 850.25,
        unassigned_cost_previous_month: 920.45
      }
    ],
    meta: {
      total_count: 1,
      limit: 100,
      offset: 0
    }
  },

  // Optimizations overview
  optimizationOverview: {
    data: [
      {
        type: 'delete_idle_resources',
        status: 'available',
        total_count: 23,
        total_saving: 1250.75,
        cloud_accounts: ['aws-demo', 'azure-demo']
      },
      {
        type: 'resize_resources',
        status: 'available',
        total_count: 15,
        total_saving: 890.25,
        cloud_accounts: ['aws-demo', 'gcp-demo']
      },
      {
        type: 'ri_sp_recommendations',
        status: 'available',
        total_count: 8,
        total_saving: 2150.00,
        cloud_accounts: ['aws-demo']
      }
    ]
  },

  // Expenses data
  expenses: {
    data: [
      {
        pool_id: 'pool-1',
        pool_name: 'Production',
        cost: 8940.25,
        limit: 10000.00,
        percentage: 89.4,
        savings: 450.75,
        children: [
          {
            pool_id: 'pool-1-1',
            pool_name: 'Web Services',
            cost: 4560.80,
            percentage: 51.0
          },
          {
            pool_id: 'pool-1-2',
            pool_name: 'Database',
            cost: 2890.45,
            percentage: 32.3
          }
        ]
      },
      {
        pool_id: 'pool-2',
        pool_name: 'Development',
        cost: 3580.90,
        limit: 5000.00,
        percentage: 71.6,
        savings: 210.30
      },
      {
        pool_id: 'pool-3',
        pool_name: 'Testing',
        cost: 1890.35,
        limit: 2500.00,
        percentage: 75.6,
        savings: 95.20
      }
    ]
  },

  // Clean expenses
  cleanExpenses: {
    data: [
      {
        date: '2024-11-01',
        cost: 489.25,
        breakdown: {
          aws: 245.50,
          azure: 125.75,
          gcp: 118.00
        }
      },
      {
        date: '2024-11-02',
        cost: 512.80,
        breakdown: {
          aws: 267.40,
          azure: 130.25,
          gcp: 115.15
        }
      }
    ]
  },

  // Resources data
  resources: {
    data: [
      {
        cloud_resource_id: 'i-1234567890abcdef0',
        name: 'prod-web-server-01',
        cloud_type: 'aws',
        resource_type: 'Instance',
        region: 'us-east-1',
        pool_id: 'pool-1',
        pool_name: 'Production',
        owner_id: 'user-1',
        owner_name: 'John Doe',
        cost: 245.50,
        last_seen: '2024-11-30T10:30:00Z',
        first_seen: '2024-01-15T08:00:00Z',
        tags: {
          Environment: 'Production',
          Application: 'WebApp',
          Team: 'Platform'
        },
        optimization_saving_potential: 75.25,
        optimization_status: 'available'
      },
      {
        cloud_resource_id: 'vol-0987654321fedcba0',
        name: 'prod-db-storage-01',
        cloud_type: 'aws',
        resource_type: 'Volume',
        region: 'us-east-1',
        pool_id: 'pool-1-2',
        pool_name: 'Database',
        owner_id: 'user-2',
        owner_name: 'Jane Smith',
        cost: 125.75,
        last_seen: '2024-11-30T09:45:00Z',
        first_seen: '2024-01-20T14:30:00Z',
        tags: {
          Environment: 'Production',
          Application: 'Database',
          Team: 'Data'
        },
        optimization_saving_potential: 45.30,
        optimization_status: 'available'
      }
    ],
    meta: {
      total_count: 156,
      limit: 50,
      offset: 0
    }
  },

  // Recommendations
  recommendations: {
    data: [
      {
        id: 'rec-1',
        type: 'delete_idle_resources',
        status: 'available',
        priority: 'high',
        title: 'Delete Idle Instances',
        description: '3 EC2 instances have been idle for the past 30 days',
        estimated_savings: 456.75,
        cloud_account_id: 'aws-demo',
        cloud_account_name: 'AWS Demo Account',
        resource_count: 3,
        created_at: '2024-11-28T10:00:00Z',
        details: [
          {
            resource_id: 'i-1234567890abcdef0',
            resource_name: 'dev-test-instance-01',
            reason: 'No network activity for 30+ days',
            estimated_savings: 152.25
          }
        ]
      },
      {
        id: 'rec-2',
        type: 'resize_resources',
        status: 'available',
        priority: 'medium',
        title: 'Resize Over-provisioned Instances',
        description: '5 instances are consistently under-utilized',
        estimated_savings: 234.50,
        cloud_account_id: 'aws-demo',
        cloud_account_name: 'AWS Demo Account',
        resource_count: 5,
        created_at: '2024-11-27T14:30:00Z'
      }
    ]
  },

  // Archived recommendations
  archivedRecommendationsCount: {
    data: {
      total_count: 45,
      breakdown: {
        delete_idle_resources: 23,
        resize_resources: 15,
        ri_sp_recommendations: 7
      }
    }
  },

  archivedRecommendationsBreakdown: {
    data: [
      {
        type: 'delete_idle_resources',
        total_count: 23,
        total_savings: 1567.80,
        resources: 23
      },
      {
        type: 'resize_resources',
        total_count: 15,
        total_savings: 892.45,
        resources: 15
      },
      {
        type: 'ri_sp_recommendations',
        total_count: 7,
        total_savings: 2150.25,
        resources: 7
      }
    ]
  },

  // Environment and pools
  environments: {
    data: [
      {
        id: 'env-1',
        name: 'Production Environment',
        description: 'Main production workloads',
        resource_count: 25,
        active: true,
        cost: 5640.80,
        created_at: '2024-01-01T00:00:00Z'
      },
      {
        id: 'env-2',
        name: 'Development Environment',
        description: 'Development and testing workloads',
        resource_count: 18,
        active: true,
        cost: 1890.45,
        created_at: '2024-02-15T00:00:00Z'
      }
    ]
  },

  pools: {
    data: [
      {
        id: 'pool-1',
        name: 'Production',
        parent_id: null,
        cost: 8940.25,
        limit: 10000.00,
        percentage: 89.4,
        resource_count: 45,
        employee_count: 8,
        purpose: 'production',
        auto_extension: false
      },
      {
        id: 'pool-2',
        name: 'Development',
        parent_id: null,
        cost: 3580.90,
        limit: 5000.00,
        percentage: 71.6,
        resource_count: 23,
        employee_count: 12,
        purpose: 'development',
        auto_extension: true
      }
    ]
  },

  // Employees
  employees: {
    data: [
      {
        id: 'user-1',
        name: 'John Doe',
        email: 'john.doe@demo.com',
        role: 'admin',
        created_at: '2024-01-01T00:00:00Z'
      },
      {
        id: 'user-2',
        name: 'Jane Smith',
        email: 'jane.smith@demo.com',
        role: 'user',
        created_at: '2024-01-15T00:00:00Z'
      }
    ]
  },

  // Anomalies
  anomalies: {
    data: [
      {
        id: 'anomaly-1',
        name: 'Unusual Spike in Database Costs',
        description: 'Database costs increased by 250% compared to previous week',
        severity: 'high',
        status: 'open',
        created_at: '2024-11-29T16:30:00Z',
        affected_resources: ['rds-prod-01', 'rds-prod-02'],
        estimated_impact: 1250.00
      }
    ]
  },

  // Policies
  policies: {
    data: [
      {
        id: 'policy-1',
        name: 'Production Pool Limit',
        type: 'limit',
        limit: 10000.00,
        active: true,
        pool_id: 'pool-1',
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  },

  // Tagging policies
  taggingPolicies: {
    data: [
      {
        id: 'tag-policy-1',
        name: 'Required Resource Tags',
        description: 'All resources must have Environment and Owner tags',
        active: true,
        required_tags: ['Environment', 'Owner', 'Application'],
        created_at: '2024-01-01T00:00:00Z'
      }
    ]
  },

  // K8s rightsizing
  k8sRightsizing: {
    data: [
      {
        namespace: 'production',
        workload_name: 'web-app-deployment',
        workload_type: 'Deployment',
        current_cpu_request: '1000m',
        current_memory_request: '2Gi',
        recommended_cpu_request: '500m',
        recommended_memory_request: '1Gi',
        current_cost: 125.50,
        recommended_cost: 62.75,
        saving: 62.75
      }
    ]
  },

  // Power schedules
  powerSchedules: {
    data: [
      {
        id: 'schedule-1',
        name: 'Development Instances Shutdown',
        description: 'Auto-shutdown dev instances during off-hours',
        timezone: 'UTC',
        active: true,
        instances_count: 15,
        schedule: {
          weekdays: 'Mon-Fri',
          start_time: '18:00',
          end_time: '08:00'
        }
      }
    ]
  },

  // Cloud accounts
  cloudAccounts: {
    data: [
      {
        id: 'aws-demo',
        name: 'AWS Demo Account',
        type: 'aws',
        status: 'connected',
        created_at: '2024-01-01T00:00:00Z',
        last_sync: '2024-11-30T10:00:00Z',
        cost_current_month: 8940.25,
        resource_count: 156
      }
    ]
  },

  // Live demo data
  liveDemo: {
    data: {
      demo_enabled: true,
      demo_organization_id: 'demo-org-1',
      features_enabled: [
        'recommendations',
        'expenses',
        'resources',
        'pools',
        'environments',
        'anomalies',
        'policies'
      ]
    }
  },

  // Default response for any other endpoint
  default: {
    data: [],
    meta: {
      total_count: 0,
      limit: 50,
      offset: 0
    }
  }
};

module.exports = mockData;