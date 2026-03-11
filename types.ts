import { LucideIcon } from 'lucide-react';

export interface Robot {
  id: string;
  name: string;
  type: 'internal' | 'external';
  provider?: string;
  description?: string;
  extensionId?: string;
  isEnabled: boolean;
  updatedAt: string;
  publishedAt?: string; // New: Last publish time
  hasUnpublishedChanges?: boolean; // New: Indicator for banner
}

export interface ChatSettingsProfile {
  id: string;
  name: string;
  updatedAt: string;
  // In a real app, this would contain the actual config object (languages, prompts, etc.)
  // For UI demo, we assume the detail view handles the state internally or via API
}

export interface AppState {
  robots: Robot[];
  activeRobotId: string | null;
}

export type MenuId = 
  | 'workbench-info'
  | 'quick-start'
  | 'extension-center' 
  | 'smart-robot' 
  | 'user-config' 
  | 'settings' // Parent
  | 'chat-settings'
  | 'developer-settings'
  | 'team' 
  | 'data' 
  | 'monitor' 
  | 'analysis' 
  | 'chat-history'
  // Robot Internal Tabs
  | 'bot-basic'
  | 'bot-faq'
  | 'bot-doc'
  | 'bot-task'
  | 'bot-opt'
  | 'bot-history';

export interface MenuItem {
  id: MenuId;
  label: string;
  icon?: LucideIcon;
  path?: string;
  children?: MenuItem[];
  isExpanded?: boolean;
  separatorAbove?: boolean;
}