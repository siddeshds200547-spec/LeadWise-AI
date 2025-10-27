export type LeadSegment = 'High-Potential' | 'Needs-Nurturing' | 'Low-Priority' | 'Not Scored';

export type Lead = {
  id: string;
  name: string;
  email: string;
  company: string;
  jobTitle: string;
  phone: string;
  leadScore: number | null;
  segment: LeadSegment;
  lastContact: string;
  avatarUrl: string;
  source: string;
  createdDate: string;
  notes?: string;
};

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export type Task = {
  id: string;
  title: string;
  leadId: string;
  leadName: string;
  dueDate: string;
  status: TaskStatus;
};

export type ActivityType = 'Email' | 'Call' | 'Meeting' | 'Note';

export type Activity = {
  id: string;
  leadId: string;
  type: ActivityType;
  date: string;
  description: string;
  user: string;
};
