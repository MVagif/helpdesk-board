export async function GET() {
  const tickets = [
    {
      id: 't-1001',
      title: 'Cannot connect to VPN',
      description: 'User reports intermittent VPN connectivity errors.',
      priority: 'High',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-31T14:05:00Z'
    },
    {
      id: 't-1002',
      title: 'Email not syncing on mobile',
      description: 'Exchange email not syncing on Android device.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Alicia Gray',
      updatedAt: '2025-11-01T09:40:00Z'
    },
    {
      id: 't-1003',
      title: 'Printer offline on 3rd floor',
      description: 'Shared printer shows offline for all users.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-10-29T12:22:00Z'
    },
    {
      id: 't-1004',
      title: 'SSO login fails for Jira',
      description: 'Multiple users cannot log into Jira via SSO.',
      priority: 'High',
      status: 'On Hold',
      assignee: 'DevOps Queue',
      updatedAt: '2025-11-02T16:10:00Z'
    },
    {
      id: 't-1005',
      title: 'Laptop blue screen after update',
      description: 'BSOD when resuming from sleep after patch KB502.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Rapid Response',
      updatedAt: '2025-11-03T08:05:00Z'
    },
    {
      id: 't-1006',
      title: 'New hire account provisioning',
      description: 'Create accounts for 3 new hires in Marketing.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'HR IT',
      updatedAt: '2025-11-01T14:33:00Z'
    },
    {
      id: 't-1007',
      title: 'Wi-Fi drops in conference room A',
      description: 'Packet loss observed during video calls.',
      priority: 'High',
      status: 'Open',
      assignee: 'Network Team',
      updatedAt: '2025-10-30T10:02:00Z'
    },
    {
      id: 't-1008',
      title: 'Password reset request',
      description: 'User locked out after vacation.',
      priority: 'Low',
      status: 'Resolved',
      assignee: 'Service Desk',
      updatedAt: '2025-11-04T07:50:00Z'
    },
    {
      id: 't-1009',
      title: 'Access to finance share',
      description: 'Requesting read access to \\\\corp\\\\finance.',
      priority: 'Medium',
      status: 'Open',
      assignee: 'Unassigned',
      updatedAt: '2025-11-03T11:48:00Z'
    },
    {
      id: 't-1010',
      title: 'Slack notifications delayed',
      description: 'Mobile push notifications arrive late.',
      priority: 'Low',
      status: 'On Hold',
      assignee: 'Collab Apps',
      updatedAt: '2025-10-28T15:19:00Z'
    },
    {
      id: 't-1011',
      title: 'Mac cannot mount SMB share',
      description: 'SMBv1 disabled; need guidance for SMBv3.',
      priority: 'Medium',
      status: 'In Progress',
      assignee: 'Desktop Team',
      updatedAt: '2025-11-02T18:55:00Z'
    },
    {
      id: 't-1012',
      title: 'Okta factor enrollment issue',
      description: 'New iPhone cannot enroll Okta Verify.',
      priority: 'High',
      status: 'Open',
      assignee: 'Identity Team',
      updatedAt: '2025-11-04T13:31:00Z'
    },
    {
      id: 't-1013',
      title: 'Broken HDMI port in huddle room',
      description: 'HDMI cable/port not detected by any laptop.',
      priority: 'Low',
      status: 'Open',
      assignee: 'Facilities',
      updatedAt: '2025-10-27T09:07:00Z'
    },
    {
      id: 't-1014',
      title: 'Salesforce role update',
      description: 'Rep promoted to Senior; needs new permissions.',
      priority: 'Medium',
      status: 'Resolved',
      assignee: 'CRM Admin',
      updatedAt: '2025-11-05T12:00:00Z'
    },
    {
      id: 't-1015',
      title: 'Endpoint AV false positive',
      description: 'Legit app flagged and quarantined.',
      priority: 'High',
      status: 'In Progress',
      assignee: 'Security Ops',
      updatedAt: '2025-11-05T16:42:00Z'
    },
    {
      id: 't-1016',
      title: 'Finance report export timeout',
      description: 'Monthly export fails after 30s.',
      priority: 'Critical',
      status: 'Open',
      assignee: 'Data Platform',
      updatedAt: '2025-11-06T08:10:00Z'
    }
  ];

  return Response.json(tickets);
}
