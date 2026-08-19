export type UserRole = 
  | 'OPERATOR' 
  | 'ADMIN' 
  | 'ENFORCEMENT_OFFICER' 
  | 'PARKING_MANAGER';

export type UserPermission = 
  | 'VIEW_DASHBOARD'
  | 'VIEW_CAMERAS'
  | 'MANAGE_CAMERAS'
  | 'REVIEW_VIOLATIONS'
  | 'DISMISS_VIOLATIONS'
  | 'VIEW_EVIDENCE'
  | 'DOWNLOAD_EVIDENCE'
  | 'VIEW_BILLING'
  | 'MANAGE_TARIFFS'
  | 'VIEW_ANALYTICS'
  | 'MANAGE_SETTINGS'
  | 'TRIGGER_DEMO_SCENARIOS';

export interface UserProfile {
  id: string;
  name: string;
  badgeNumber: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  department: string;
  permissions: UserPermission[];
  shiftStatus: 'ON_DUTY' | 'BREAK' | 'OFF_DUTY';
  activeSince: string;
}

export const ROLE_PERMISSIONS: Record<UserRole, UserPermission[]> = {
  OPERATOR: [
    'VIEW_DASHBOARD',
    'VIEW_CAMERAS',
    'REVIEW_VIOLATIONS',
    'DISMISS_VIOLATIONS',
    'VIEW_EVIDENCE',
    'VIEW_BILLING',
    'TRIGGER_DEMO_SCENARIOS'
  ],
  ADMIN: [
    'VIEW_DASHBOARD',
    'VIEW_CAMERAS',
    'MANAGE_CAMERAS',
    'REVIEW_VIOLATIONS',
    'DISMISS_VIOLATIONS',
    'VIEW_EVIDENCE',
    'DOWNLOAD_EVIDENCE',
    'VIEW_BILLING',
    'MANAGE_TARIFFS',
    'VIEW_ANALYTICS',
    'MANAGE_SETTINGS',
    'TRIGGER_DEMO_SCENARIOS'
  ],
  ENFORCEMENT_OFFICER: [
    'VIEW_DASHBOARD',
    'VIEW_CAMERAS',
    'REVIEW_VIOLATIONS',
    'VIEW_EVIDENCE',
    'DOWNLOAD_EVIDENCE',
    'TRIGGER_DEMO_SCENARIOS'
  ],
  PARKING_MANAGER: [
    'VIEW_DASHBOARD',
    'VIEW_CAMERAS',
    'VIEW_BILLING',
    'MANAGE_TARIFFS',
    'VIEW_ANALYTICS',
    'VIEW_EVIDENCE'
  ]
};
