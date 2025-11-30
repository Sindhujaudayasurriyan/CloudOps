// Generate power schedules data
function getPowerSchedulesData() {
  const scheduleNames = [
    'Development Instances Shutdown',
    'Testing Environment Auto-shutdown',
    'Weekend Instance Power-off',
    'Non-Production Hours Schedule',
    'Staging Environment Management',
    'Demo Environment Schedule'
  ];
  
  const descriptions = [
    'Auto-shutdown development instances during off-hours to save costs',
    'Automatic power management for testing environments',
    'Shut down non-production instances on weekends',
    'Power management for non-critical workloads',
    'Automated scheduling for staging environments',
    'Demo environment power schedule'
  ];
  
  const timezones = ['UTC', 'America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney'];
  const daysOfWeek = [
    'Mon-Fri', 'Mon-Sun', 'Weekends Only', 
    'Mon-Wed-Fri', 'Custom Schedule'
  ];
  
  const data = [];
  const totalSchedules = Math.floor(Math.random() * 8) + 3;
  
  for (let i = 0; i < totalSchedules; i++) {
    const name = scheduleNames[Math.floor(Math.random() * scheduleNames.length)];
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    const timezone = timezones[Math.floor(Math.random() * timezones.length)];
    const days = daysOfWeek[Math.floor(Math.random() * daysOfWeek.length)];
    
    const startHour = Math.floor(Math.random() * 12) + 8; // 8 AM to 8 PM
    const endHour = Math.floor(Math.random() * 12) + 8; // 8 AM to 8 PM
    
    const instancesCount = Math.floor(Math.random() * 50) + 5;
    const active = Math.random() > 0.2; // 80% chance of being active
    
    data.push({
      id: `schedule-${i + 1}`,
      name: name,
      description: description,
      timezone: timezone,
      active: active,
      instances_count: instancesCount,
      schedule: {
        days_of_week: days,
        start_time: `${String(startHour).padStart(2, '0')}:00`,
        end_time: `${String(endHour).padStart(2, '0')}:00`,
        timezone: timezone
      },
      cost_savings: {
        monthly_estimate: parseFloat((instancesCount * 50 * 0.3).toFixed(2)), // Rough estimate
        yearly_estimate: parseFloat((instancesCount * 50 * 0.3 * 12).toFixed(2))
      },
      created_at: new Date(Date.now() - Math.random() * 180 * 24 * 60 * 60 * 1000).toISOString(),
      last_execution: active ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : null,
      next_execution: active ? new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : null
    });
  }
  
  return {
    data,
    meta: {
      total_count: data.length,
      active_schedules: data.filter(s => s.active).length,
      total_instances_managed: data.reduce((sum, s) => sum + s.instances_count, 0),
      total_monthly_savings: parseFloat(data.reduce((sum, s) => sum + s.cost_savings.monthly_estimate, 0).toFixed(2))
    }
  };
}

module.exports = {
  getPowerSchedulesData
};