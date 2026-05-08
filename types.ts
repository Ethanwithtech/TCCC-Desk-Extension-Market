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

// ========== DeskClaw Types ==========

export type DeskClawTab = 'overview' | 'agents' | 'skills' | 'docs' | 'channels' | 'settings';

export interface DeskClawSkill {
  id: string;
  name: string;
  description: string;
  emoji?: string;
  homepage?: string;
  version?: string;
  source: 'bundled' | 'managed' | 'workspace' | 'clawhub';
  enabled: boolean;
  userInvocable?: boolean;
  disableModelInvocation?: boolean;
  requires?: {
    bins?: string[];
    env?: string[];
    config?: string[];
  };
  primaryEnv?: string;
  metadata?: string; // YAML frontmatter raw
  instructions?: string; // SKILL.md body content
  installedAt?: string;
}

export interface WorkScheduleDay {
  enabled: boolean;
  startTime: string; // "HH:mm" e.g. "09:00"
  endTime: string;   // "HH:mm" e.g. "18:00"
}

export interface WorkSchedule {
  timezone: string;
  days: {
    monday: WorkScheduleDay;
    tuesday: WorkScheduleDay;
    wednesday: WorkScheduleDay;
    thursday: WorkScheduleDay;
    friday: WorkScheduleDay;
    saturday: WorkScheduleDay;
    sunday: WorkScheduleDay;
  };
  holidayMode?: 'follow_schedule' | 'always_off' | 'always_on';
  offlineMessage?: string; // Message shown to users when agent is off-duty
}

export interface DeskClawAgent {
  id: string;
  name: string;
  model: string;
  identity: string; // System prompt
  workspace: string;
  region?: string;
  status: 'online' | 'offline' | 'busy';
  skillIds: string[];
  channelIds: string[];
  createdAt: string;
  // Extended fields for agent configuration
  systemPrompt?: string; // Detailed system prompt / persona
  temperature?: number;
  maxTokens?: number;
  topP?: number;
  welcomeMessage?: string; // First message to users
  fallbackMessage?: string; // When agent can't answer
  tags?: string[];
  // Work schedule - when agent is available to handle conversations
  workSchedule?: WorkSchedule;
}

export interface DeskClawChannel {
  id: string;
  name: string;
  type: 'webchat' | 'wechat' | 'whatsapp' | 'telegram' | 'qqbot' | 'custom';
  status: 'connected' | 'disconnected' | 'pending';
  agentId?: string;
  config?: Record<string, string>;
  createdAt: string;
}

export interface DeskClawDoc {
  id: string;
  name: string;
  type: 'api' | 'guide' | 'faq' | 'custom';
  content?: string;
  summary?: string;
  fileSize?: string;
  uploadedAt: string;
  status: 'processed' | 'processing' | 'failed';
}

export interface DeskClawGatewayConfig {
  endpoint: string;
  port: number;
  protocol: 'http' | 'ws' | 'both';
  apiKey?: string;
  status: 'connected' | 'disconnected' | 'connecting';
  lastPingAt?: string;
  version?: string;
  model?: string;
}

export interface ClawHubSkill {
  id: string;
  slug: string;
  name: string;
  description: string;
  emoji?: string;
  author: string;
  downloads: number;
  version: string;
  category: string;
  tags: string[];
  homepage?: string;
}