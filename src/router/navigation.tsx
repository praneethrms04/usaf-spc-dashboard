import type { JSX } from 'react';
import {
  DashboardIcon, StudentsIcon, DocIcon, ImportIcon, MegaphoneIcon, CalendarIcon,
  GraphIcon, PolicyIcon, ContactIcon, QuestionIcon, LinkIcon, ShieldIcon,
  SettingsIcon, FeedbackIcon, NotesIcon,
} from '@/components/icons';

export interface NavItem {
  label: string;
  path: string;
  icon: (p: { size?: number }) => JSX.Element;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: DashboardIcon },
  { label: 'Students', path: '/students', icon: StudentsIcon },
  { label: 'Completed Students', path: '/completed-students', icon: DocIcon },
  { label: 'Import Students Data', path: '/import', icon: ImportIcon },
  { label: 'Announcements', path: '/announcements', icon: MegaphoneIcon },
  { label: 'Calendar', path: '/calendar', icon: CalendarIcon },
  { label: 'Knowledge Graph', path: '/knowledge-graph', icon: GraphIcon },
  { label: 'Policy Memos & Guidelines', path: '/policy-memos', icon: PolicyIcon },
  { label: 'Points of Contact', path: '/points-of-contact', icon: ContactIcon },
  { label: 'Q&A', path: '/qa', icon: QuestionIcon },
  { label: 'Quick Links', path: '/quick-links', icon: LinkIcon },
];

export const SECONDARY_NAV: NavItem[] = [
  { label: 'PII', path: '/pii', icon: ShieldIcon },
  { label: 'Settings', path: '/settings', icon: SettingsIcon },
  { label: 'Site Feedback', path: '/feedback', icon: FeedbackIcon },
  { label: 'Release Notes', path: '/release-notes', icon: NotesIcon },
];
