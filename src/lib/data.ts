import type { Lead, Task, Activity, LeadSegment } from './types';
import { PlaceHolderImages } from './placeholder-images';

const avatarUrls = PlaceHolderImages.filter(img => img.id.startsWith('avatar')).map(img => img.imageUrl);

const getSegmentFromScore = (score: number | null): LeadSegment => {
  if (score === null) return 'Not Scored';
  if (score > 90) return 'High-Potential';
  if (score > 70) return 'Needs-Nurturing';
  return 'Low-Priority';
};

const rawLeads: Omit<Lead, 'segment'>[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.j@example.com',
    company: 'Innovate Inc.',
    jobTitle: 'Marketing Manager',
    phone: '123-456-7890',
    leadScore: 92,
    lastContact: '2024-07-19T10:00:00Z',
    avatarUrl: avatarUrls[0] || '',
    source: 'Website',
    createdDate: '2024-07-15T09:00:00Z'
  },
  {
    id: '2',
    name: 'Bob Williams',
    email: 'bob.w@example.com',
    company: 'Solutions Corp.',
    jobTitle: 'Sales Director',
    phone: '234-567-8901',
    leadScore: 78,
    lastContact: '2024-07-17T14:30:00Z',
    avatarUrl: avatarUrls[1] || '',
    source: 'Referral',
    createdDate: '2024-07-10T11:00:00Z'
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie.b@example.com',
    company: 'Data Systems',
    jobTitle: 'CTO',
    phone: '345-678-9012',
    leadScore: null,
    lastContact: '2024-07-20T11:00:00Z',
    avatarUrl: avatarUrls[2] || '',
    source: 'LinkedIn',
    createdDate: '2024-07-18T14:00:00Z'
  },
  {
    id: '4',
    name: 'Diana Miller',
    email: 'diana.m@example.com',
    company: 'Creative LLC',
    jobTitle: 'Art Director',
    phone: '456-789-0123',
    leadScore: 35,
    lastContact: '2024-07-14T09:00:00Z',
    avatarUrl: avatarUrls[3] || '',
    source: 'Advertisement',
    createdDate: '2024-07-12T09:00:00Z'
  },
  {
    id: '5',
    name: 'Ethan Davis',
    email: 'ethan.d@example.com',
    company: 'Quantum Tech',
    jobTitle: 'Data Analyst',
    phone: '567-890-1234',
    leadScore: null,
    lastContact: '2024-07-21T16:00:00Z',
    avatarUrl: avatarUrls[4] || '',
    source: 'Website',
    createdDate: '2024-06-15T10:00:00Z'
  },
  {
    id: '6',
    name: 'Fiona Green',
    email: 'fiona.g@example.com',
    company: 'Global Exports',
    jobTitle: 'CEO',
    phone: '678-901-2345',
    leadScore: 95,
    lastContact: '2024-07-18T12:00:00Z',
    avatarUrl: avatarUrls[5] || '',
    source: 'Partner',
    createdDate: '2024-05-20T09:00:00Z'
  },
];

export const leads: Lead[] = rawLeads.map(lead => ({
  ...lead,
  segment: getSegmentFromScore(lead.leadScore),
}));


export const tasks: Task[] = [
  { id: '1', title: 'Follow up with Alice Johnson', leadId: '1', leadName: 'Alice Johnson', dueDate: '2024-07-24', status: 'Pending' },
  { id: '2', title: 'Prepare proposal for Bob Williams', leadId: '2', leadName: 'Bob Williams', dueDate: '2024-07-23', status: 'In Progress' },
  { id: '3', title: 'Schedule demo with Charlie Brown', leadId: '3', leadName: 'Charlie Brown', dueDate: '2024-07-25', status: 'Pending' },
  { id: '4', title: 'Send initial email to Diana Miller', leadId: '4', leadName: 'Diana Miller', dueDate: '2024-07-24', status: 'Pending' },
  { id: '5', title: 'Call Fiona Green to discuss needs', leadId: '6', leadName: 'Fiona Green', dueDate: '2024-07-23', status: 'Completed' },
];

export const activities: Activity[] = [
    { id: '1', leadId: '1', type: 'Email', date: '2024-07-19T10:00:00Z', description: 'Sent follow-up email about our new features.', user: 'You' },
    { id: '2', leadId: '1', type: 'Call', date: '2024-07-15T15:00:00Z', description: 'Had a 30-minute call to discuss pricing.', user: 'You' },
    { id: '3', leadId: '1', type: 'Note', date: '2024-07-15T15:30:00Z', description: 'Alice is interested in the enterprise plan. Key pain point is integration with their existing CRM.', user: 'You' },
    { id: '4', leadId: '2', type: 'Meeting', date: '2024-07-17T14:30:00Z', description: 'Presented proposal to Bob and his team. They had positive feedback.', user: 'You' },
    { id: '5', leadId: '3', type: 'Email', date: '2024-07-20T11:00:00Z', description: 'Initial contact made. Sent introductory materials.', user: 'You' },
];
