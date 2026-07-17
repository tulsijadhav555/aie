export const agents = [
  {
    id: 'agent-1',
    name: 'Aria',
    role: 'Data Operations',
    status: 'Active',
    score: 92,
    tasksCompleted: 414,
    activeTasks: 7,
    throughput: '12/hr',
    mode: 'Autonomous',
    lastAction: 'Processing dataset sync',
    queueDepth: 4,
    summary: 'Aria coordinates data workflows and resolves pipeline issues while maintaining high throughput.',
    kpis: [
      { label: 'Success rate', value: '97%' },
      { label: 'Response time', value: '480 ms' },
      { label: 'Capacity', value: '88%' },
      { label: 'Uptime', value: '99.8%' },
    ],
    recentTasks: [
      {
        id: 'task-1',
        title: 'Process edge sensor batch',
        description: 'Completed batch extraction and validation for edge devices.',
        status: 'Done',
      },
      {
        id: 'task-2',
        title: 'Validate model predictions',
        description: 'Review and flag uncertain forecast outcomes.',
        status: 'Review',
      },
      {
        id: 'task-3',
        title: 'Sync anomaly log',
        description: 'Push anomaly recording to the central archive.',
        status: 'In progress',
      },
    ],
    insights: [
      {
        title: 'Peak throughput period',
        detail: 'Highest throughput observed between 10:00 and 12:00 UTC.',
      },
      {
        title: 'Task queue depth',
        detail: 'Queue depth is stable, with light spikes due to external API latency.',
      },
    ],
  },
  {
    id: 'agent-2',
    name: 'Nova',
    role: 'Service Monitoring',
    status: 'Idle',
    score: 87,
    tasksCompleted: 328,
    activeTasks: 3,
    throughput: '8/hr',
    mode: 'Pausing',
    lastAction: 'Observing service health metrics',
    queueDepth: 2,
    summary: 'Nova tracks live service performance and generates alerts for anomalous behavior.',
    kpis: [
      { label: 'Alert accuracy', value: '91%' },
      { label: 'Mean time to detect', value: '1.2 min' },
      { label: 'Active checks', value: '24' },
      { label: 'Health score', value: '94%' },
    ],
    recentTasks: [
      {
        id: 'task-4',
        title: 'Audit database responses',
        description: 'Validated response latency across service endpoints.',
        status: 'Done',
      },
      {
        id: 'task-5',
        title: 'Schedule service heartbeat',
        description: 'Prepared new heartbeat check for inventory API.',
        status: 'Pending',
      },
      {
        id: 'task-6',
        title: 'Flag capacity warning',
        description: 'Notified operators about CPU saturation risks.',
        status: 'Review',
      },
    ],
    insights: [
      {
        title: 'Alert rate trending down',
        detail: 'Fewer alerts triggered after recent configuration updates.',
      },
      {
        title: 'Idle state reason',
        detail: 'No active incidents pending, enabling resource optimization.',
      },
    ],
  },
];
