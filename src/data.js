export const navItems = [
  'Dashboard',
  'Admin roles',
  'Membership plan',
  'Permissions',
  'Activation keys',
  'Crops overview',
  'Survey builder',
  'Payments',
  'Activity log',
  'Settings'
]

export const starterState = {
  cooperatives: [
    {
      id: 884,
      name: 'Green Harvest Co-op',
      city: 'Nassau',
      region: 'New Providence',
      status: 'Active',
      farmers: 12,
      contact: 'Maya Rolle',
      email: 'greenharvest@example.com',
      plan: 'Multiple Crops',
      lat: 42,
      top: 42,
      left: 58
    },
    {
      id: 885,
      name: 'Island Soil Collective',
      city: 'Freeport',
      region: 'Grand Bahama',
      status: 'Pending',
      farmers: 8,
      contact: 'Jason Bain',
      email: 'islandsoil@example.com',
      plan: 'Two Crop',
      lat: 15,
      top: 18,
      left: 65
    },
    {
      id: 886,
      name: 'Sunrise Growers',
      city: 'Andros Town',
      region: 'Andros',
      status: 'Active',
      farmers: 17,
      contact: 'Tia Johnson',
      email: 'sunrise@example.com',
      plan: 'Family Plan + Multiple Crops',
      lat: 35,
      top: 52,
      left: 46
    }
  ],
  farmers: [
    {
      id: 1001,
      name: 'Alicia Ferguson',
      cooperativeId: 884,
      region: 'New Providence',
      status: 'Verified',
      crop: 'Tomato',
      phone: '(242) 555-0121',
      farmSize: '4 acres',
      top: 45,
      left: 56
    },
    {
      id: 1002,
      name: 'Devon Major',
      cooperativeId: 884,
      region: 'New Providence',
      status: 'Pending',
      crop: 'Lettuce',
      phone: '(242) 555-0135',
      farmSize: '2.5 acres',
      top: 39,
      left: 54
    },
    {
      id: 1003,
      name: 'Renee Smith',
      cooperativeId: 885,
      region: 'Grand Bahama',
      status: 'Verified',
      crop: 'Pepper',
      phone: '(242) 555-0177',
      farmSize: '3 acres',
      top: 14,
      left: 62
    },
    {
      id: 1004,
      name: 'Kendall Pinder',
      cooperativeId: 886,
      region: 'Andros',
      status: 'Flagged',
      crop: 'Cassava',
      phone: '(242) 555-0199',
      farmSize: '5 acres',
      top: 55,
      left: 44
    }
  ],
  roles: [
    { id: 1, title: 'System Admin', members: 2, access: 'All modules' },
    { id: 2, title: 'Field Officer', members: 5, access: 'Farmers, surveys, crops' },
    { id: 3, title: 'Finance Manager', members: 1, access: 'Payments, plans, logs' }
  ],
  plans: [
    { id: 1, name: 'One Crop', price: '$19/mo', description: 'For individual farmers growing one primary crop.', features: ['1 crop profile', 'Basic reporting', 'SMS reminders'] },
    { id: 2, name: 'Two Crop', price: '$29/mo', description: 'Great for farmers managing two active crop lines.', features: ['2 crop profiles', 'Harvest tracking', 'Cooperative support'] },
    { id: 3, name: 'Multiple Crops', price: '$49/mo', description: 'For advanced operations with multiple crop cycles.', features: ['Unlimited crops', 'Yield trends', 'Priority support'] },
    { id: 4, name: 'Family Plan', price: '$59/mo', description: 'Shared plan for household farming operations.', features: ['Up to 4 family users', 'Shared billing', 'Combined records'] },
    { id: 5, name: 'Family Plan + Multiple Crops', price: '$79/mo', description: 'Best plan for larger family farms and mixed production.', features: ['Family users', 'Unlimited crops', 'Advanced analytics'] }
  ],
  permissions: [
    { id: 1, role: 'System Admin', module: 'Dashboard', level: 'Full Access' },
    { id: 2, role: 'Field Officer', module: 'Survey Builder', level: 'Create & Submit' },
    { id: 3, role: 'Finance Manager', module: 'Payments', level: 'Approve & Export' },
    { id: 4, role: 'Co-op Clerk', module: 'Farmers', level: 'View & Edit' }
  ],
  activationKeys: [
    { id: 1, code: 'DMT-AGRI-4481', assignedTo: 'Green Harvest Co-op', status: 'Active', expires: '2026-10-20' },
    { id: 2, code: 'DMT-AGRI-9812', assignedTo: 'Island Soil Collective', status: 'Pending', expires: '2026-07-15' },
    { id: 3, code: 'DMT-AGRI-7610', assignedTo: 'Sunrise Growers', status: 'Used', expires: '2026-11-05' }
  ],
  surveys: [
    { id: 1, title: 'Season Readiness Survey', questions: 12, status: 'Published' },
    { id: 2, title: 'Irrigation Assessment', questions: 8, status: 'Draft' },
    { id: 3, title: 'Crop Loss Follow-up', questions: 10, status: 'Published' }
  ],
  payments: [
    { id: 1, account: 'Green Harvest Co-op', amount: '$320', status: 'Paid', dueDate: '2026-03-30' },
    { id: 2, account: 'Island Soil Collective', amount: '$180', status: 'Overdue', dueDate: '2026-03-12' },
    { id: 3, account: 'Sunrise Growers', amount: '$540', status: 'Pending', dueDate: '2026-03-27' }
  ],
  activityLog: [
    { id: 1, action: 'Updated cooperative profile', user: 'Ayden Admin', time: 'Today · 10:25 AM' },
    { id: 2, action: 'Created new farmer record', user: 'Field Officer', time: 'Today · 9:40 AM' },
    { id: 3, action: 'Activated annual subscription', user: 'Finance Manager', time: 'Yesterday · 4:10 PM' }
  ],
  settings: {
    organizationName: 'Bahamas Agriculture Admin',
    supportEmail: 'support@dimitra.local',
    notifications: true,
    darkSidebar: true,
    autoSaveDrafts: true
  }
}
