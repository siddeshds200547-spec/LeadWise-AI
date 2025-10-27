import type { Lead, Task, Activity, LeadStatus } from './types';
import { PlaceHolderImages } from './placeholder-images';

const avatarUrls = PlaceHolderImages.filter(img => img.id.startsWith('avatar')).map(img => img.imageUrl);

const getStatusFromScore = (score: number): LeadStatus => {
  if (score > 80) return 'Hot Potential';
  if (score > 60) return 'Warm Potential';
  return 'Cold Potential';
};

const rawLeads: Omit<Lead, 'status'>[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    email: 'alex.j@example.com',
    company: 'Innovate Inc.',
    jobTitle: 'Marketing Manager',
    phone: '123-456-7890',
    leadScore: 92,
    lastContact: '2024-07-22T10:00:00Z',
    avatarUrl: avatarUrls[0] || '',
    source: 'Website',
    createdDate: '2024-07-15T09:00:00Z'
  },
  {
    id: '2',
    name: 'Samantha Bee',
    email: 'samantha.b@example.com',
    company: 'Solutions Corp.',
    jobTitle: 'Sales Director',
    phone: '234-567-8901',
    leadScore: 88,
    lastContact: '2024-07-21T14:30:00Z',
    avatarUrl: avatarUrls[1] || '',
    source: 'Referral',
    createdDate: '2024-07-10T11:00:00Z'
  },
  {
    id: '3',
    name: 'John Doe',
    email: 'john.d@example.com',
    company: 'Tech Giants',
    jobTitle: 'CTO',
    phone: '345-678-9012',
    leadScore: 75,
    lastContact: '2024-07-20T11:00:00Z',
    avatarUrl: avatarUrls[2] || '',
    source: 'LinkedIn',
    createdDate: '2024-07-18T14:00:00Z'
  },
  {
    id: '4',
    name: 'Jane Smith',
    email: 'jane.s@example.com',
    company: 'Creative Co.',
    jobTitle: 'Art Director',
    phone: '456-789-0123',
    leadScore: 65,
    lastContact: '2024-07-23T09:00:00Z',
    avatarUrl: avatarUrls[3] || '',
    source: 'Advertisement',
    createdDate: '2024-07-23T09:00:00Z'
  },
  {
    id: '5',
    name: 'Peter Jones',
    email: 'peter.j@example.com',
    company: 'Data Driven LLC',
    jobTitle: 'Data Analyst',
    phone: '567-890-1234',
    leadScore: 45,
    lastContact: '2024-06-30T16:00:00Z',
    avatarUrl: avatarUrls[4] || '',
    source: 'Website',
    createdDate: '2024-06-15T10:00:00Z'
  },
  {
    id: '6',
    name: 'Maria Garcia',
    email: 'maria.g@example.com',
    company: 'Global Exports',
    jobTitle: 'CEO',
    phone: '678-901-2345',
    leadScore: 95,
    lastContact: '2024-07-15T12:00:00Z',
    avatarUrl: avatarUrls[5] || '',
    source: 'Partner',
    createdDate: '2024-05-20T09:00:00Z'
  },
  {
    id: '7',
    name: 'Chris Lee',
    email: 'chris.l@example.com',
    company: 'Fast Forward',
    jobTitle: 'Operations Manager',
    phone: '789-012-3456',
    leadScore: 81,
    lastContact: '2024-07-22T15:00:00Z',
    avatarUrl: avatarUrls[6] || '',
    source: 'Trade Show',
    createdDate: '2024-07-20T13:00:00Z'
  },
    {
    id: '8',
    name: 'Emily White',
    email: 'emily.w@example.com',
    company: 'Synergy Systems',
    jobTitle: 'Project Manager',
    phone: '890-123-4567',
    leadScore: 79,
    lastContact: '2024-07-23T11:30:00Z',
    avatarUrl: avatarUrls[7] || '',
    source: 'Website',
    createdDate: '2024-07-21T16:00:00Z'
  }
];

export const leads: Lead[] = rawLeads.map(lead => ({
  ...lead,
  status: getStatusFromScore(lead.leadScore),
}));


export const tasks: Task[] = [
  { id: '1', title: 'Follow up with Alex Johnson', leadId: '1', leadName: 'Alex Johnson', dueDate: '2024-07-24', status: 'Pending' },
  { id: '2', title: 'Prepare proposal for Samantha Bee', leadId: '2', leadName: 'Samantha Bee', dueDate: '2024-07-23', status: 'In Progress' },
  { id: '3', title: 'Schedule demo with John Doe', leadId: '3', leadName: 'John Doe', dueDate: '2024-07-25', status: 'Pending' },
  { id: '4', title: 'Send initial email to Jane Smith', leadId: '4', leadName: 'Jane Smith', dueDate: '2024-07-24', status: 'Pending' },
  { id: '5', title: 'Call Chris Lee to discuss needs', leadId: '7', leadName: 'Chris Lee', dueDate: '2024-07-23', status: 'Completed' },
  { id: '6', title: 'Finalize contract with Maria Garcia', leadId: '6', leadName: 'Maria Garcia', dueDate: '2024-07-18', status: 'Completed' },
];

export const activities: Activity[] = [
    { id: '1', leadId: '1', type: 'Email', date: '2024-07-22T10:00:00Z', description: 'Sent follow-up email about our new features.', user: 'You' },
    { id: '2', leadId: '1', type: 'Call', date: '2024-07-20T15:00:00Z', description: 'Had a 30-minute call to discuss pricing.', user: 'You' },
    { id: '3', leadId: '1', type: 'Note', date: '2024-07-20T15:30:00Z', description: 'Alex is interested in the enterprise plan. Key pain point is integration with their existing CRM.', user: 'You' },
    { id: '4', leadId: '2', type: 'Meeting', date: '2024-07-21T14:30:00Z', description: 'Presented proposal to Samantha and her team. They had positive feedback.', user: 'You' },
    { id: '5', leadId: '3', type: 'Email', date: '2024-07-20T11:00:00Z', description: 'Initial contact made. Sent introductory materials.', user: 'You' },
    { id: '6', leadId: '7', type: 'Call', date: '2024-07-22T15:00:00Z', description: 'Completed discovery call. Lead is qualified.', user: 'You' }
];
