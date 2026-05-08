import React, { useState } from 'react';
import {
  ArrowLeft, LayoutDashboard, Users, Puzzle, FileText, Radio, Settings,
  Wifi, WifiOff, Activity, BrainCircuit, Plus, Search, MoreVertical,
  ChevronRight, Download, Sparkles, X, Check, Trash2, Edit3, Eye,
  RefreshCw, Upload, Globe, MessageCircle, Link2, Shield, Server,
  Code, Copy, ExternalLink, BookOpen, AlertCircle, Loader2, Send,
  Bot, Cpu, MapPin, ToggleLeft, ToggleRight, Filter, Tag,
  Clock, FolderGit2, GitBranch, FileCode2,
  Thermometer, Hash, MessageSquare, Unplug, ChevronDown
} from 'lucide-react';
import type {
  DeskClawTab, DeskClawSkill, DeskClawAgent, DeskClawChannel,
  DeskClawDoc, DeskClawGatewayConfig, ClawHubSkill, WorkSchedule, WorkScheduleDay
} from '../types';
import { useLanguage } from '../i18n/LanguageContext';

// ============ Mock Data ============

const mockGateway: DeskClawGatewayConfig = {
  endpoint: 'http://lighthouse-server:3000',
  port: 3000,
  protocol: 'both',
  apiKey: 'sk-****-****-****-deskclaw',
  status: 'connected',
  lastPingAt: '2026-03-11 15:14:52',
  version: '2026.3.8',
  model: 'tencentcodingplan/kimi-k2.5',
};

const mockSkills: DeskClawSkill[] = [
  {
    id: 'sk-1', name: 'shadows-skill-factory', description: '创建新技能 - 通过自然语言描述自动生成 SKILL.md',
    emoji: '🏭', version: '1.1.0', source: 'managed', enabled: true, userInvocable: true,
    installedAt: '2026-03-01',
    instructions: '你是一个技能工厂助手，可以根据用户的自然语言描述生成符合 OpenClaw 规范的 SKILL.md 文件。\n\n## 使用方法\n用户描述需求后，生成包含 YAML frontmatter 和详细指令的 SKILL.md 内容。',
  },
  {
    id: 'sk-2', name: 'meeting-minutes', description: '会议纪要生成 - 自动整理会议内容生成结构化纪要',
    emoji: '📝', version: '1.4.0', source: 'managed', enabled: true, userInvocable: true,
    installedAt: '2026-03-02',
    instructions: '你是一个会议记录助手。当用户提供会议录音转写文本或会议笔记时，你需要：\n1. 提取关键议题\n2. 整理讨论要点\n3. 列出行动项和负责人\n4. 生成结构化的会议纪要',
  },
  {
    id: 'sk-3', name: 'prompt-generator', description: 'AI 绘画/写作提示词生成器',
    emoji: '🎨', version: '1.2.1', source: 'clawhub', enabled: true, userInvocable: true,
    installedAt: '2026-03-05',
    instructions: '根据用户的创意描述，生成适用于各种 AI 绘画工具（Midjourney、DALL-E、Stable Diffusion）的高质量提示词。',
  },
  {
    id: 'sk-4', name: 'report-processor', description: 'PDF 研报解析 - 提取关键数据和结论',
    emoji: '📊', version: '1.0.0', source: 'workspace', enabled: true, userInvocable: true,
    requires: { bins: ['uv'] },
    installedAt: '2026-03-08',
    instructions: '解析 PDF 研究报告，提取关键数据、图表信息和核心结论，生成结构化摘要。',
  },
  {
    id: 'sk-5', name: 'desk-api-helper', description: 'TCCC Desk API 助手 - 会话转接与主动联系',
    emoji: '🔌', version: '1.0.0', source: 'workspace', enabled: true, userInvocable: true,
    requires: { env: ['TCCC_SDK_APPID', 'TCCC_SECRET_KEY'] },
    primaryEnv: 'TCCC_SECRET_KEY',
    installedAt: '2026-03-11',
    instructions: `你是 TCCC Desk API 助手。你可以帮助用户调用以下 API：

## 1. 会话转接 (transfer_session)
- 接口: POST /v4/desk_http_svc/transfer_session
- 参数: SessionId(必填), Type(转接类型: Agent/SkillGroup), SkillGroupId, StaffAccount
- 用途: 将当前会话转接给指定坐席或技能组

## 2. 主动联系用户 (contact_user)
- 接口: POST /v4/desk_http_svc/contact_user
- 参数: UserId(必填), Description(可选)
- 用途: 主动发起与用户的会话

## 错误码
- 10001: 参数错误
- 10002: 会话不存在
- 10003: 坐席不在线
- 10004: 技能组不存在`,
  },
  {
    id: 'sk-6', name: 'weather', description: '天气查询 - 获取全球城市天气信息',
    emoji: '🌤️', version: '1.0.0', source: 'bundled', enabled: false, userInvocable: true,
    installedAt: '2026-02-20',
    instructions: '查询指定城市的天气信息，包括温度、湿度、风速等。',
  },
  {
    id: 'sk-7', name: 'github', description: 'GitHub CLI 操作 - 管理仓库和 PR',
    emoji: '🐙', version: '1.0.0', source: 'bundled', enabled: false,
    requires: { bins: ['gh'] },
    installedAt: '2026-02-20',
    instructions: '通过 GitHub CLI 管理仓库、PR、Issues 等。',
  },
];

const defaultWorkDay: WorkScheduleDay = { enabled: true, startTime: '09:00', endTime: '18:00' };
const defaultOffDay: WorkScheduleDay = { enabled: false, startTime: '09:00', endTime: '18:00' };

const defaultWorkSchedule: WorkSchedule = {
  timezone: 'Asia/Shanghai',
  days: {
    monday: { ...defaultWorkDay }, tuesday: { ...defaultWorkDay }, wednesday: { ...defaultWorkDay },
    thursday: { ...defaultWorkDay }, friday: { ...defaultWorkDay },
    saturday: { ...defaultOffDay }, sunday: { ...defaultOffDay },
  },
  holidayMode: 'follow_schedule',
  offlineMessage: '当前非工作时间，我会在工作时间回复您，感谢您的理解。',
};

const mockAgents: DeskClawAgent[] = [
  {
    id: 'agent-1', name: '华南区客服代理', model: 'kimi-k2.5', identity: '你是华南区房地产客服专员，负责深圳、广州、珠海等地区的楼盘咨询。',
    workspace: '/root/.openclaw/workspace/huanan', region: '华南', status: 'online',
    skillIds: ['sk-1', 'sk-2', 'sk-5'], channelIds: ['ch-1'], createdAt: '2026-03-01',
    workSchedule: {
      timezone: 'Asia/Shanghai',
      days: {
        monday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        tuesday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        wednesday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        thursday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        friday: { enabled: true, startTime: '09:00', endTime: '18:00' },
        saturday: { enabled: true, startTime: '10:00', endTime: '16:00' },
        sunday: { enabled: false, startTime: '09:00', endTime: '18:00' },
      },
      holidayMode: 'follow_schedule',
      offlineMessage: '您好，当前非工作时间，华南区客服将在工作时间为您服务。',
    },
  },
  {
    id: 'agent-2', name: '华东区客服代理', model: 'kimi-k2.5', identity: '你是华东区房地产客服专员，负责上海、杭州、南京等地区的楼盘咨询。',
    workspace: '/root/.openclaw/workspace/huadong', region: '华东', status: 'online',
    skillIds: ['sk-1', 'sk-3', 'sk-5'], channelIds: ['ch-2'], createdAt: '2026-03-02',
    workSchedule: {
      timezone: 'Asia/Shanghai',
      days: {
        monday: { enabled: true, startTime: '08:30', endTime: '17:30' },
        tuesday: { enabled: true, startTime: '08:30', endTime: '17:30' },
        wednesday: { enabled: true, startTime: '08:30', endTime: '17:30' },
        thursday: { enabled: true, startTime: '08:30', endTime: '17:30' },
        friday: { enabled: true, startTime: '08:30', endTime: '17:30' },
        saturday: { enabled: false, startTime: '09:00', endTime: '18:00' },
        sunday: { enabled: false, startTime: '09:00', endTime: '18:00' },
      },
      holidayMode: 'follow_schedule',
      offlineMessage: '您好，华东区客服工作时间为周一至周五 8:30-17:30，请在工作时间联系我们。',
    },
  },
  {
    id: 'agent-3', name: '通用问答代理', model: 'kimi-k2.5', identity: '你是企业通用客服代理，处理一般性咨询和转接需求。',
    workspace: '/root/.openclaw/workspace/general', status: 'busy',
    skillIds: ['sk-1', 'sk-2', 'sk-4', 'sk-5'], channelIds: ['ch-1', 'ch-2', 'ch-3'], createdAt: '2026-02-28',
    workSchedule: {
      timezone: 'Asia/Shanghai',
      days: {
        monday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        tuesday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        wednesday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        thursday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        friday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        saturday: { enabled: true, startTime: '00:00', endTime: '23:59' },
        sunday: { enabled: true, startTime: '00:00', endTime: '23:59' },
      },
      holidayMode: 'always_on',
      offlineMessage: '',
    },
  },
];

const mockChannels: DeskClawChannel[] = [
  { id: 'ch-1', name: 'Web 在线客服', type: 'webchat', status: 'connected', agentId: 'agent-1', createdAt: '2026-03-01' },
  { id: 'ch-2', name: '微信公众号', type: 'wechat', status: 'connected', agentId: 'agent-2', createdAt: '2026-03-02' },
  { id: 'ch-3', name: 'QQ Bot', type: 'qqbot', status: 'pending', createdAt: '2026-03-05' },
];

const mockDocs: DeskClawDoc[] = [
  {
    id: 'doc-1', name: 'Desk-会话转接 API 文档', type: 'api',
    summary: '包含会话转接 (transfer_session) 和主动联系用户 (contact_user) 两个核心 API 的完整说明',
    fileSize: '45 KB', uploadedAt: '2026-03-11', status: 'processed',
  },
  {
    id: 'doc-2', name: '华南区楼盘手册', type: 'guide',
    summary: '深圳、广州、珠海等地区在售楼盘的详细信息、户型、价格区间',
    fileSize: '2.3 MB', uploadedAt: '2026-03-05', status: 'processed',
  },
  {
    id: 'doc-3', name: '常见客户问题 FAQ', type: 'faq',
    summary: '整理了 200+ 常见客户咨询问题及标准回复模板',
    fileSize: '128 KB', uploadedAt: '2026-03-03', status: 'processed',
  },
];

const mockClawHubSkills: ClawHubSkill[] = [
  { id: 'ch-1', slug: 'web-scraper', name: 'web-scraper', description: '智能网页抓取与内容提取', emoji: '🕸️', author: 'openclaw-team', downloads: 12500, version: '2.1.0', category: '工具', tags: ['web', 'scraping', 'data'], homepage: 'https://clawhub.com/skills/web-scraper' },
  { id: 'ch-2', slug: 'code-reviewer', name: 'code-reviewer', description: '自动代码审查和改进建议', emoji: '🔍', author: 'dev-tools', downloads: 8200, version: '1.5.0', category: '开发', tags: ['code', 'review', 'quality'] },
  { id: 'ch-3', slug: 'email-composer', name: 'email-composer', description: '智能邮件撰写助手', emoji: '✉️', author: 'biz-tools', downloads: 6300, version: '1.3.0', category: '办公', tags: ['email', 'writing', 'business'] },
  { id: 'ch-4', slug: 'data-analyst', name: 'data-analyst', description: '数据分析和可视化报告', emoji: '📈', author: 'data-team', downloads: 9800, version: '2.0.1', category: '数据', tags: ['data', 'analysis', 'charts'] },
  { id: 'ch-5', slug: 'customer-support', name: 'customer-support', description: '客服对话优化和智能回复', emoji: '💬', author: 'support-ai', downloads: 15600, version: '3.0.0', category: '客服', tags: ['support', 'chat', 'customer'] },
  { id: 'ch-6', slug: 'doc-translator', name: 'doc-translator', description: '多语言文档翻译', emoji: '🌐', author: 'lang-tools', downloads: 7400, version: '1.8.0', category: '翻译', tags: ['translation', 'language', 'document'] },
  { id: 'ch-7', slug: 'api-tester', name: 'api-tester', description: 'API 接口测试和文档生成', emoji: '🧪', author: 'dev-tools', downloads: 5100, version: '1.2.0', category: '开发', tags: ['api', 'testing', 'docs'] },
  { id: 'ch-8', slug: 'knowledge-base', name: 'knowledge-base', description: '企业知识库管理和检索', emoji: '📚', author: 'enterprise-ai', downloads: 11200, version: '2.2.0', category: '企业', tags: ['knowledge', 'enterprise', 'search'] },
];


// ============ Props ============

interface DeskClawDetailProps {
  onBack: () => void;
}

// ============ Main Component ============

export const DeskClawDetail: React.FC<DeskClawDetailProps> = ({ onBack }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<DeskClawTab>('overview');
  const [gateway, setGateway] = useState(mockGateway);
  const [skills, setSkills] = useState(mockSkills);
  const [agents, setAgents] = useState(mockAgents);
  const [channels, setChannels] = useState(mockChannels);
  const [docs] = useState(mockDocs);

  // Skill modals
  const [showSkillDetail, setShowSkillDetail] = useState<DeskClawSkill | null>(null);
  const [showClawHub, setShowClawHub] = useState(false);
  const [showAIGenerator, setShowAIGenerator] = useState(false);
  const [showCustomSkill, setShowCustomSkill] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiGeneratedSkill, setAiGeneratedSkill] = useState<string | null>(null);
  const [skillSearchQuery, setSkillSearchQuery] = useState('');
  const [hubSearchQuery, setHubSearchQuery] = useState('');
  const [hubCategory, setHubCategory] = useState('全部');

  // Custom Skill form
  const [customSkillMethod, setCustomSkillMethod] = useState<'directory' | 'git' | 'manual'>('manual');
  const [customSkillForm, setCustomSkillForm] = useState({
    name: '', description: '', directory: '', gitUrl: '', gitBranch: 'main',
    skillMdContent: '---\nname: my-custom-skill\ndescription: 描述你的技能功能\nmetadata:\n  openclaw:\n    emoji: "🔧"\n    requires:\n      bins: []\n      env: []\n---\n\n在这里编写技能指令...\n',
  });

  // Agent modals
  const [showAgentDetail, setShowAgentDetail] = useState<DeskClawAgent | null>(null);
  const [editingAgent, setEditingAgent] = useState<DeskClawAgent | null>(null); // For editing existing agent
  const [showCreateAgent, setShowCreateAgent] = useState(false);
  const [newAgent, setNewAgent] = useState({
    name: '', model: 'kimi-k2.5', region: '', identity: '',
    systemPrompt: '', temperature: 0.7, maxTokens: 4096, topP: 0.9,
    welcomeMessage: '', fallbackMessage: '抱歉，我无法回答这个问题，请稍后再试或转接人工客服。',
    workspace: '/root/.openclaw/workspace/', skillIds: [] as string[], channelIds: [] as string[],
    workSchedule: JSON.parse(JSON.stringify(defaultWorkSchedule)) as WorkSchedule,
  });

  // Channel modals
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  const [newChannel, setNewChannel] = useState({
    name: '', type: 'webchat' as DeskClawChannel['type'], agentId: '',
    config: {} as Record<string, string>,
  });

  const tabs: { id: DeskClawTab; label: string; icon: React.ElementType }[] = [
    { id: 'overview', label: t('claw.overview'), icon: LayoutDashboard },
    { id: 'agents', label: t('claw.agents'), icon: Users },
    { id: 'skills', label: t('claw.skills'), icon: Puzzle },
    { id: 'docs', label: t('claw.knowledge'), icon: FileText },
    { id: 'channels', label: t('claw.channels'), icon: Radio },
    { id: 'settings', label: t('claw.gateway'), icon: Settings },
  ];

  const handleToggleSkill = (id: string) => {
    setSkills(prev => prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s));
  };

  const handleAIGenerate = () => {
    if (!aiPrompt.trim()) return;
    setAiGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      const generatedContent = `---
name: custom-doc-reader
description: 技术文档阅读助手 - 根据文档内容辅助接口调用和问题排查
metadata: {"openclaw": {"emoji": "📖", "requires": {"env": ["TCCC_SDK_APPID"]}}}
---

你是一个技术文档阅读助手，专门帮助用户理解和使用技术文档中描述的 API 接口。

## 核心能力

1. **文档解析**: 读取并理解技术文档的结构和内容
2. **接口调用指导**: 根据文档说明，指导用户正确调用 API
3. **参数构造**: 帮助用户构造正确的请求参数
4. **错误排查**: 根据错误码对照表帮助定位问题

## 工作流程

当用户提供技术文档或描述需求时：
1. 解析文档中的 API 接口说明
2. 提取请求地址、方法、参数列表和返回格式
3. 根据用户的具体需求，生成正确的请求示例
4. 如遇到错误，对照文档中的错误码表给出解决建议

## 注意事项

- 严格按照文档中的参数要求构造请求
- 必填参数缺失时需要提醒用户
- 对于敏感操作（如删除、转接），需要确认后再执行`;
      
      setAiGeneratedSkill(generatedContent);
      setAiGenerating(false);
    }, 2000);
  };

  const handleInstallClawHubSkill = (hubSkill: ClawHubSkill) => {
    const newSkill: DeskClawSkill = {
      id: `sk-hub-${Date.now()}`,
      name: hubSkill.name,
      description: hubSkill.description,
      emoji: hubSkill.emoji,
      version: hubSkill.version,
      source: 'clawhub',
      enabled: false,
      userInvocable: true,
      installedAt: new Date().toISOString().split('T')[0],
      instructions: `从 ClawHub 安装的技能: ${hubSkill.description}`,
    };
    setSkills(prev => [...prev, newSkill]);
  };

  const handleInstallAISkill = () => {
    if (!aiGeneratedSkill) return;
    const newSkill: DeskClawSkill = {
      id: `sk-ai-${Date.now()}`,
      name: 'custom-doc-reader',
      description: '技术文档阅读助手 - 根据文档内容辅助接口调用和问题排查',
      emoji: '📖',
      version: '1.0.0',
      source: 'workspace',
      enabled: true,
      userInvocable: true,
      requires: { env: ['TCCC_SDK_APPID'] },
      installedAt: new Date().toISOString().split('T')[0],
      instructions: aiGeneratedSkill,
    };
    setSkills(prev => [...prev, newSkill]);
    setShowAIGenerator(false);
    setAiPrompt('');
    setAiGeneratedSkill(null);
  };

  const handleCreateAgent = () => {
    if (!newAgent.name.trim()) return;
    const agent: DeskClawAgent = {
      id: `agent-${Date.now()}`,
      name: newAgent.name,
      model: newAgent.model,
      identity: newAgent.identity || newAgent.systemPrompt,
      workspace: newAgent.workspace + newAgent.name.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase(),
      region: newAgent.region || undefined,
      status: 'offline',
      skillIds: newAgent.skillIds,
      channelIds: newAgent.channelIds,
      createdAt: new Date().toISOString().split('T')[0],
      systemPrompt: newAgent.systemPrompt,
      temperature: newAgent.temperature,
      maxTokens: newAgent.maxTokens,
      topP: newAgent.topP,
      welcomeMessage: newAgent.welcomeMessage,
      fallbackMessage: newAgent.fallbackMessage,
      workSchedule: newAgent.workSchedule,
    };
    setAgents(prev => [...prev, agent]);
    setShowCreateAgent(false);
    setNewAgent({
      name: '', model: 'kimi-k2.5', region: '', identity: '',
      systemPrompt: '', temperature: 0.7, maxTokens: 4096, topP: 0.9,
      welcomeMessage: '', fallbackMessage: '抱歉，我无法回答这个问题，请稍后再试或转接人工客服。',
      workspace: '/root/.openclaw/workspace/', skillIds: [], channelIds: [],
      workSchedule: JSON.parse(JSON.stringify(defaultWorkSchedule)),
    });
  };

  const handleEditAgent = (agent: DeskClawAgent) => {
    setEditingAgent(JSON.parse(JSON.stringify(agent))); // Deep clone for editing
    setShowAgentDetail(null);
  };

  const handleSaveAgent = () => {
    if (!editingAgent) return;
    setAgents(prev => prev.map(a => a.id === editingAgent.id ? editingAgent : a));
    setEditingAgent(null);
  };

  const handleDeleteAgent = (id: string) => {
    setAgents(prev => prev.filter(a => a.id !== id));
    setShowAgentDetail(null);
    setEditingAgent(null);
  };

  const handleCreateChannel = () => {
    if (!newChannel.name.trim()) return;
    const channel: DeskClawChannel = {
      id: `ch-${Date.now()}`,
      name: newChannel.name,
      type: newChannel.type,
      status: 'pending',
      agentId: newChannel.agentId || undefined,
      config: newChannel.config,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setChannels(prev => [...prev, channel]);
    setShowCreateChannel(false);
    setNewChannel({ name: '', type: 'webchat', agentId: '', config: {} });
  };

  const handleInstallCustomSkill = () => {
    const name = customSkillForm.name.trim() || 'custom-skill';
    const newSkill: DeskClawSkill = {
      id: `sk-custom-${Date.now()}`,
      name,
      description: customSkillForm.description || '自定义接入技能',
      emoji: '🔧',
      version: '1.0.0',
      source: 'workspace',
      enabled: true,
      userInvocable: true,
      installedAt: new Date().toISOString().split('T')[0],
      instructions: customSkillMethod === 'manual' ? customSkillForm.skillMdContent : `来源: ${customSkillMethod === 'directory' ? customSkillForm.directory : customSkillForm.gitUrl}`,
    };
    setSkills(prev => [...prev, newSkill]);
    setShowCustomSkill(false);
    setCustomSkillForm({
      name: '', description: '', directory: '', gitUrl: '', gitBranch: 'main',
      skillMdContent: '---\nname: my-custom-skill\ndescription: 描述你的技能功能\nmetadata:\n  openclaw:\n    emoji: "🔧"\n    requires:\n      bins: []\n      env: []\n---\n\n在这里编写技能指令...\n',
    });
  };

  // ============ Render Sub-Pages ============

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Gateway Status */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <Server size={20} className="text-gray-500" />
            Gateway {t('claw.gatewayConnectionStatus').replace('Gateway ', '')}
          </h3>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
            gateway.status === 'connected' ? 'bg-green-50 text-green-700' : 
            gateway.status === 'connecting' ? 'bg-yellow-50 text-yellow-700' :
            'bg-red-50 text-red-700'
          }`}>
            {gateway.status === 'connected' ? <Wifi size={14} /> : <WifiOff size={14} />}
            {gateway.status === 'connected' ? t('claw.connected') : gateway.status === 'connecting' ? t('claw.connecting') : t('claw.disconnected')}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Endpoint</p>
            <p className="text-sm font-mono text-gray-800 truncate">{gateway.endpoint}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">{t('claw.model')}</p>
            <p className="text-sm font-mono text-gray-800 truncate">{gateway.model}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">{t('claw.version')}</p>
            <p className="text-sm font-mono text-gray-800">{gateway.version}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">{t('claw.lastPing')}</p>
            <p className="text-sm text-gray-800">{gateway.lastPingAt}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: '活跃代理', value: agents.filter(a => a.status === 'online').length, total: agents.length, color: 'text-blue-600', bg: 'bg-blue-50', icon: Users },
          { label: '已启用技能', value: skills.filter(s => s.enabled).length, total: skills.length, color: 'text-green-600', bg: 'bg-green-50', icon: Puzzle },
          { label: '已连接渠道', value: channels.filter(c => c.status === 'connected').length, total: channels.length, color: 'text-purple-600', bg: 'bg-purple-50', icon: Radio },
          { label: '知识库文档', value: docs.filter(d => d.status === 'processed').length, total: docs.length, color: 'text-orange-600', bg: 'bg-orange-50', icon: FileText },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon size={18} className={stat.color} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800">{stat.value}<span className="text-sm font-normal text-gray-400 ml-1">/ {stat.total}</span></p>
            <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{t('claw.quickActions')}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: t('claw.addAgent'), icon: Users, action: () => setActiveTab('agents'), color: 'text-blue-600 bg-blue-50 hover:bg-blue-100' },
            { label: t('claw.installSkill'), icon: Download, action: () => { setActiveTab('skills'); setShowClawHub(true); }, color: 'text-green-600 bg-green-50 hover:bg-green-100' },
            { label: t('claw.aiGenerateSkill'), icon: Sparkles, action: () => { setActiveTab('skills'); setShowAIGenerator(true); }, color: 'text-purple-600 bg-purple-50 hover:bg-purple-100' },
            { label: t('claw.uploadDoc'), icon: Upload, action: () => setActiveTab('docs'), color: 'text-orange-600 bg-orange-50 hover:bg-orange-100' },
          ].map((item, i) => (
            <button key={i} onClick={item.action} className={`flex items-center gap-3 p-4 rounded-lg transition-colors ${item.color}`}>
              <item.icon size={20} />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{t('claw.recentActivity')}</h3>
        <div className="space-y-3">
          {[
            { time: '15:14', text: '华南区客服代理 完成会话转接操作', type: 'success' },
            { time: '15:10', text: 'desk-api-helper 技能已安装并启用', type: 'info' },
            { time: '14:55', text: '通用问答代理 处理了 3 条客户咨询', type: 'default' },
            { time: '14:30', text: 'Desk-会话转接 API 文档 处理完成，已加入知识库', type: 'success' },
            { time: '14:00', text: '微信公众号渠道 连接状态检查通过', type: 'default' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <span className="text-gray-400 font-mono w-12 shrink-0">{item.time}</span>
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                item.type === 'success' ? 'bg-green-500' : item.type === 'info' ? 'bg-blue-500' : 'bg-gray-300'
              }`} />
              <span className="text-gray-600">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Helper: get work schedule summary text
  const getScheduleSummary = (schedule?: WorkSchedule): string => {
    if (!schedule) return t('claw.noSchedule');
    const dayNames = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const;
    const dayLabels = [t('claw.mon'), t('claw.tue'), t('claw.wed'), t('claw.thu'), t('claw.fri'), t('claw.sat'), t('claw.sun')];
    const enabledDays = dayNames.filter(d => schedule.days[d].enabled);
    if (enabledDays.length === 7) {
      const first = schedule.days[enabledDays[0]];
      if (first.startTime === '00:00' && first.endTime === '23:59') return t('claw.allDayOnline');
      return `${t('claw.everyday')} ${first.startTime}-${first.endTime}`;
    }
    if (enabledDays.length === 0) return t('claw.noWorkdays');
    const workDayIndices = enabledDays.map(d => dayNames.indexOf(d));
    const daysStr = workDayIndices.map(i => dayLabels[i]).join('、');
    const first = schedule.days[enabledDays[0]];
    return `${daysStr} ${first.startTime}-${first.endTime}`;
  };

  const renderAgents = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{t('claw.agentManagement')}</h3>
        <button onClick={() => setShowCreateAgent(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Plus size={16} /> {t('claw.newAgentBtn')}
        </button>
      </div>
      <p className="text-sm text-gray-500">{t('claw.agentManagementDesc')}</p>

      <div className="grid gap-4">
        {agents.map(agent => (
          <div
            key={agent.id}
            className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3 cursor-pointer" onClick={() => setShowAgentDetail(agent)}>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  agent.status === 'online' ? 'bg-green-50 text-green-600' :
                  agent.status === 'busy' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  <Bot size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                    {agent.name}
                    {agent.region && (
                      <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full flex items-center gap-1">
                        <MapPin size={10} />{agent.region}
                      </span>
                    )}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">{agent.model}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={(e) => { e.stopPropagation(); handleEditAgent(agent); }}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-gray-500 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                  <Edit3 size={12} /> {t('claw.edit')}
                </button>
                <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                  agent.status === 'online' ? 'bg-green-50 text-green-600' :
                  agent.status === 'busy' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-gray-100 text-gray-500'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === 'online' ? 'bg-green-500' :
                    agent.status === 'busy' ? 'bg-yellow-500' :
                    'bg-gray-400'
                  }`} />
                  {agent.status === 'online' ? t('claw.online') : agent.status === 'busy' ? t('claw.busy') : t('claw.offline')}
                </div>
                <ChevronRight size={16} className="text-gray-400 cursor-pointer" onClick={() => setShowAgentDetail(agent)} />
              </div>
            </div>

            <p className="text-sm text-gray-500 mb-3 line-clamp-1">{agent.identity}</p>

            <div className="flex items-center gap-4 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Puzzle size={12} />{agent.skillIds.length} {t('claw.skillCount')}</span>
              <span className="flex items-center gap-1"><Radio size={12} />{agent.channelIds.length} {t('claw.channelCount')}</span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-blue-50 text-blue-600">
                <Clock size={11} />{getScheduleSummary(agent.workSchedule)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSkills = () => {
    const filteredSkills = skills.filter(s =>
      s.name.toLowerCase().includes(skillSearchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(skillSearchQuery.toLowerCase())
    );

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800">{t('claw.skillManagement')}</h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowCustomSkill(true)} className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg text-sm hover:bg-orange-600 transition-colors">
              <FolderGit2 size={16} /> {t('claw.customInstall')}
            </button>
            <button onClick={() => setShowAIGenerator(true)} className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors">
              <Sparkles size={16} /> {t('claw.aiGenerateSkill')}
            </button>
            <button onClick={() => setShowClawHub(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
              <Download size={16} /> {t('claw.installFromHub')}
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder={t('claw.searchInstalledSkills')}
            value={skillSearchQuery}
            onChange={(e) => setSkillSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
        </div>

        {/* Source tags */}
        <div className="flex items-center gap-2 flex-wrap">
          {[t('claw.all'), 'workspace', 'managed', 'bundled', 'clawhub'].map(tag => {
            const count = tag === t('claw.all') ? skills.length : skills.filter(s => s.source === tag).length;
            return (
              <button key={tag} className="px-3 py-1 rounded-full text-xs border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 transition-colors">
                {tag} <span className="text-gray-400 ml-1">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Skills list */}
        <div className="space-y-2">
          {filteredSkills.map(skill => (
            <div
              key={skill.id}
              className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between hover:shadow-sm transition-shadow group"
            >
              <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer" onClick={() => setShowSkillDetail(skill)}>
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-lg shrink-0">
                  {skill.emoji || '🔧'}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-800 text-sm">{skill.name}</h4>
                    {skill.version && <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">v{skill.version}</span>}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      skill.source === 'workspace' ? 'bg-orange-50 text-orange-600' :
                      skill.source === 'managed' ? 'bg-blue-50 text-blue-600' :
                      skill.source === 'clawhub' ? 'bg-green-50 text-green-600' :
                      'bg-gray-100 text-gray-500'
                    }`}>{skill.source}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{skill.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 ml-4 shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); handleToggleSkill(skill.id); }}
                  className={`transition-colors ${skill.enabled ? 'text-green-500' : 'text-gray-300'}`}
                >
                  {skill.enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>
                <button onClick={() => setShowSkillDetail(skill)} className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-all">
                  <Eye size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderDocs = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{t('claw.knowledgeBase')}</h3>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Upload size={16} /> {t('claw.uploadDoc')}
        </button>
      </div>
      <p className="text-sm text-gray-500">{t('claw.knowledgeBaseDesc')}</p>

      <div className="space-y-3">
        {docs.map(doc => (
          <div key={doc.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-sm transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  doc.type === 'api' ? 'bg-blue-50 text-blue-600' :
                  doc.type === 'guide' ? 'bg-green-50 text-green-600' :
                  doc.type === 'faq' ? 'bg-purple-50 text-purple-600' :
                  'bg-gray-50 text-gray-600'
                }`}>
                  {doc.type === 'api' ? <Code size={18} /> :
                   doc.type === 'guide' ? <BookOpen size={18} /> :
                   doc.type === 'faq' ? <MessageCircle size={18} /> :
                   <FileText size={18} />}
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 text-sm">{doc.name}</h4>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                      doc.type === 'api' ? 'bg-blue-50 text-blue-600' :
                      doc.type === 'guide' ? 'bg-green-50 text-green-600' :
                      doc.type === 'faq' ? 'bg-purple-50 text-purple-600' :
                      'bg-gray-50 text-gray-500'
                    }`}>{doc.type.toUpperCase()}</span>
                    <span className="text-[10px] text-gray-400">{doc.fileSize}</span>
                    <span className="text-[10px] text-gray-400">{doc.uploadedAt}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  doc.status === 'processed' ? 'bg-green-50 text-green-600' :
                  doc.status === 'processing' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {doc.status === 'processed' ? t('claw.processed') : doc.status === 'processing' ? t('claw.processing') : t('claw.failed')}
                </span>
                <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={16} /></button>
              </div>
            </div>
            {doc.summary && <p className="text-sm text-gray-500 mt-2 ml-11">{doc.summary}</p>}
          </div>
        ))}
      </div>
    </div>
  );

  const renderChannels = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800">{t('claw.channelManagement')}</h3>
        <button onClick={() => setShowCreateChannel(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          <Plus size={16} /> {t('claw.addChannel')}
        </button>
      </div>
      <p className="text-sm text-gray-500">{t('claw.channelManagementDesc')}</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {channels.map(channel => {
          const bindAgent = agents.find(a => a.id === channel.agentId);
          return (
            <div key={channel.id} className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-sm transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    channel.type === 'webchat' ? 'bg-blue-50 text-blue-600' :
                    channel.type === 'wechat' ? 'bg-green-50 text-green-600' :
                    channel.type === 'qqbot' ? 'bg-indigo-50 text-indigo-600' :
                    'bg-gray-50 text-gray-600'
                  }`}>
                    {channel.type === 'webchat' ? <Globe size={18} /> :
                     channel.type === 'wechat' ? <MessageCircle size={18} /> :
                     <Send size={18} />}
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 text-sm">{channel.name}</h4>
                    <span className="text-[10px] text-gray-400">{channel.type}</span>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  channel.status === 'connected' ? 'bg-green-50 text-green-600' :
                  channel.status === 'pending' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {channel.status === 'connected' ? t('claw.connected') : channel.status === 'pending' ? t('claw.pendingConfig') : t('claw.disconnected')}
                </span>
              </div>
              {bindAgent && (
                <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
                  <Bot size={12} />
                  {t('claw.boundAgent')}: <span className="font-medium text-gray-700">{bindAgent.name}</span>
                </div>
              )}
              {!bindAgent && (
                <div className="flex items-center gap-2 text-xs text-gray-400 bg-gray-50 rounded-lg px-3 py-2">
                  <AlertCircle size={12} />
                  {t('claw.unboundAgent')}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-800">{t('claw.gatewaySettings')}</h3>

      <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gateway Endpoint</label>
          <input
            type="text"
            value={gateway.endpoint}
            onChange={(e) => setGateway(prev => ({ ...prev, endpoint: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 font-mono"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.port')}</label>
            <input
              type="number"
              value={gateway.port}
              onChange={(e) => setGateway(prev => ({ ...prev, port: parseInt(e.target.value) }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 font-mono"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.protocol')}</label>
            <select
              value={gateway.protocol}
              onChange={(e) => setGateway(prev => ({ ...prev, protocol: e.target.value as 'http' | 'ws' | 'both' }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
            >
              <option value="http">HTTP</option>
              <option value="ws">WebSocket</option>
              <option value="both">HTTP + WebSocket</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
          <div className="relative">
            <input
              type="password"
              value={gateway.apiKey || ''}
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 font-mono pr-20"
              readOnly
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-blue-600 hover:text-blue-700">重新生成</button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">模型</label>
          <input
            type="text"
            value={gateway.model || ''}
            onChange={(e) => setGateway(prev => ({ ...prev, model: e.target.value }))}
            className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 font-mono"
          />
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2"><Shield size={18} /> {t('claw.securityConfig')}</h4>
        <div className="space-y-4">
          {[
            { label: 'Exec Approvals', desc: t('claw.secExecApprovals'), enabled: true },
            { label: t('claw.secFileAccess'), desc: t('claw.secFileAccessDesc'), enabled: true },
            { label: t('claw.secNetworkLimit'), desc: t('claw.secNetworkLimitDesc'), enabled: false },
            { label: t('claw.secSandbox'), desc: t('claw.secSandboxDesc'), enabled: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-gray-700">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <button className={`transition-colors ${item.enabled ? 'text-green-500' : 'text-gray-300'}`}>
                {item.enabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
          保存设置
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'agents': return renderAgents();
      case 'skills': return renderSkills();
      case 'docs': return renderDocs();
      case 'channels': return renderChannels();
      case 'settings': return renderSettings();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-5">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
            <BrainCircuit size={22} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">DeskClaw</h1>
            <p className="text-sm text-gray-500">{t('claw.platformDesc')}</p>
          </div>
          <div className={`ml-4 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
            gateway.status === 'connected' ? 'bg-green-50 text-green-700 border border-green-200' :
            'bg-red-50 text-red-700 border border-red-200'
          }`}>
            <div className={`w-1.5 h-1.5 rounded-full ${gateway.status === 'connected' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`} />
            {gateway.status === 'connected' ? 'Gateway 已连接' : 'Gateway 未连接'}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-8 max-w-6xl">
        {renderTabContent()}
      </div>

      {/* ============ Modals ============ */}

      {/* Skill Detail Modal */}
      {showSkillDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[700px] max-w-[90vw] max-h-[80vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{showSkillDetail.emoji || '🔧'}</span>
                <div>
                  <h3 className="font-bold text-gray-800">{showSkillDetail.name}</h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    {showSkillDetail.version && <span className="text-xs text-gray-400">v{showSkillDetail.version}</span>}
                    <span className="text-xs text-gray-400">{t('claw.source')}: {showSkillDetail.source}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setShowSkillDetail(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-600">{showSkillDetail.description}</p>
              </div>

              {showSkillDetail.requires && (
                <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-3">
                  <p className="text-xs font-medium text-yellow-700 mb-1">{t('claw.dependencies')}</p>
                  <div className="flex flex-wrap gap-2">
                    {showSkillDetail.requires.bins?.map(b => (
                      <span key={b} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded font-mono">bin: {b}</span>
                    ))}
                    {showSkillDetail.requires.env?.map(e => (
                      <span key={e} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded font-mono">env: {e}</span>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h4 className="text-sm font-medium text-gray-700 mb-2">{t('claw.skillMdContent')}</h4>
                <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-xs font-mono overflow-auto max-h-64 leading-relaxed whitespace-pre-wrap">
                  {showSkillDetail.instructions || t('claw.noInstructions')}
                </pre>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { handleToggleSkill(showSkillDetail.id); setShowSkillDetail({ ...showSkillDetail, enabled: !showSkillDetail.enabled }); }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm ${
                    showSkillDetail.enabled ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {showSkillDetail.enabled ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                  {showSkillDetail.enabled ? t('claw.enabled') : t('claw.disabled')}
                </button>
              </div>
              <button onClick={() => setShowSkillDetail(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">
                {t('claw.close')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ClawHub Browse Modal */}
      {showClawHub && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[800px] max-w-[90vw] max-h-[80vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Download size={20} className="text-blue-600" />
                <h3 className="font-bold text-gray-800">{t('claw.clawHubMarket')}</h3>
              </div>
              <button onClick={() => setShowClawHub(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            
            <div className="px-6 pt-4 space-y-3 shrink-0">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('claw.searchSkills')}
                  value={hubSearchQuery}
                  onChange={(e) => setHubSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {[t('claw.all'), t('claw.catTools'), t('claw.catDev'), t('claw.catOffice'), t('claw.catData'), t('claw.catCS'), t('claw.catTranslation'), t('claw.catEnterprise')].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setHubCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs transition-colors ${
                      hubCategory === cat ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-auto p-6">
              <div className="grid gap-3">
                {mockClawHubSkills
                  .filter(s => {
                    const matchSearch = !hubSearchQuery || s.name.includes(hubSearchQuery) || s.description.includes(hubSearchQuery);
                    const matchCat = hubCategory === t('claw.all') || s.category === hubCategory;
                    return matchSearch && matchCat;
                  })
                  .map(hubSkill => {
                    const isInstalled = skills.some(s => s.name === hubSkill.name);
                    return (
                      <div key={hubSkill.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-xl shrink-0">{hubSkill.emoji || '🔧'}</span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-gray-800 text-sm">{hubSkill.name}</h4>
                              <span className="text-[10px] text-gray-400">v{hubSkill.version}</span>
                              <span className="text-[10px] text-gray-400 bg-gray-200 px-1.5 py-0.5 rounded">{hubSkill.category}</span>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5 truncate">{hubSkill.description}</p>
                            <div className="flex items-center gap-3 mt-1 text-[10px] text-gray-400">
                              <span>by {hubSkill.author}</span>
                              <span>{hubSkill.downloads.toLocaleString()} {t('claw.downloads')}</span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => !isInstalled && handleInstallClawHubSkill(hubSkill)}
                          disabled={isInstalled}
                          className={`shrink-0 ml-4 flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                            isInstalled ? 'bg-gray-200 text-gray-500 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
                          }`}
                        >
                          {isInstalled ? <><Check size={12} /> {t('claw.installed')}</> : <><Download size={12} /> {t('claw.install')}</>}
                        </button>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Generate Skill Modal */}
      {showAIGenerator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[750px] max-w-[90vw] max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-purple-600" />
                <h3 className="font-bold text-gray-800">AI 生成技能</h3>
              </div>
              <button onClick={() => { setShowAIGenerator(false); setAiPrompt(''); setAiGeneratedSkill(null); }} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            
            <div className="flex-1 overflow-auto p-6 space-y-4">
              <div className="bg-purple-50 border border-purple-100 rounded-lg p-4">
                <p className="text-sm text-purple-800">
                  {t('claw.aiGenerateDesc')}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">描述你的需求</label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="例如：我需要一个技能可以阅读技术文档，然后帮我完成接口调用和安装问题排查。文档包含 REST API 的接口说明、参数列表和错误码..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-purple-400 focus:ring-1 focus:ring-purple-100 min-h-[100px] resize-none"
                  rows={4}
                />
              </div>

              <button
                onClick={handleAIGenerate}
                disabled={aiGenerating || !aiPrompt.trim()}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  aiGenerating || !aiPrompt.trim()
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-purple-600 text-white hover:bg-purple-700'
                }`}
              >
                {aiGenerating ? <><Loader2 size={16} className="animate-spin" /> {t('claw.generating')}</> : <><Sparkles size={16} /> {t('claw.generateSkillMd')}</>}
              </button>

              {aiGeneratedSkill && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-700">生成结果预览</h4>
                    <button onClick={() => navigator.clipboard.writeText(aiGeneratedSkill)} className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
                      <Copy size={12} /> 复制
                    </button>
                  </div>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 text-xs font-mono overflow-auto max-h-72 leading-relaxed whitespace-pre-wrap">
                    {aiGeneratedSkill}
                  </pre>
                </div>
              )}
            </div>

            {aiGeneratedSkill && (
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0">
                <button
                  onClick={() => { setAiPrompt(''); setAiGeneratedSkill(null); }}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200"
                >
                  重新生成
                </button>
                <button
                  onClick={handleInstallAISkill}
                  className="flex items-center gap-2 px-5 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700"
                >
                  <Download size={14} /> 安装此技能
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Agent Detail Modal */}
      {showAgentDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[700px] max-w-[90vw] max-h-[80vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  showAgentDetail.status === 'online' ? 'bg-green-50 text-green-600' :
                  showAgentDetail.status === 'busy' ? 'bg-yellow-50 text-yellow-600' :
                  'bg-gray-100 text-gray-400'
                }`}>
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{showAgentDetail.name}</h3>
                  <span className="text-xs text-gray-500">{showAgentDetail.id}</span>
                </div>
              </div>
              <button onClick={() => setShowAgentDetail(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: '模型', value: showAgentDetail.model, icon: Cpu },
                  { label: '区域', value: showAgentDetail.region || '通用', icon: MapPin },
                  { label: '状态', value: showAgentDetail.status === 'online' ? '在线' : showAgentDetail.status === 'busy' ? '忙碌' : '离线', icon: Activity },
                  { label: '创建时间', value: showAgentDetail.createdAt, icon: RefreshCw },
                ].map((item, i) => (
                  <div key={i} className="bg-gray-50 rounded-lg p-3 flex items-center gap-2">
                    <item.icon size={14} className="text-gray-400 shrink-0" />
                    <div>
                      <p className="text-[10px] text-gray-400">{item.label}</p>
                      <p className="text-sm text-gray-800 font-mono">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Identity ({t('claw.systemPromptLabel')})</p>
                <div className="bg-gray-50 rounded-lg p-3 text-sm text-gray-700">{showAgentDetail.identity}</div>
              </div>
              {showAgentDetail.systemPrompt && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">{t('claw.detailPrompt')}</p>
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-3 text-xs font-mono whitespace-pre-wrap max-h-32 overflow-auto">{showAgentDetail.systemPrompt}</pre>
                </div>
              )}
              {(showAgentDetail.temperature !== undefined || showAgentDetail.maxTokens !== undefined) && (
                <div className="grid grid-cols-3 gap-2">
                  {showAgentDetail.temperature !== undefined && (
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-[10px] text-gray-400">Temperature</p>
                      <p className="text-sm font-mono text-gray-800">{showAgentDetail.temperature}</p>
                    </div>
                  )}
                  {showAgentDetail.maxTokens !== undefined && (
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-[10px] text-gray-400">Max Tokens</p>
                      <p className="text-sm font-mono text-gray-800">{showAgentDetail.maxTokens}</p>
                    </div>
                  )}
                  {showAgentDetail.topP !== undefined && (
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-[10px] text-gray-400">Top P</p>
                      <p className="text-sm font-mono text-gray-800">{showAgentDetail.topP}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Work Schedule Display */}
              {showAgentDetail.workSchedule && (
                <div>
                  <p className="text-xs text-gray-500 mb-2 flex items-center gap-1"><Clock size={12} /> {t('claw.workTime')}</p>
                  <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                    <div className="grid grid-cols-7 gap-1 mb-2">
                      {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const).map((day, i) => {
                        const d = showAgentDetail.workSchedule!.days[day];
                        return (
                          <div key={day} className={`text-center p-1.5 rounded text-[10px] ${d.enabled ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-400'}`}>
                            <p className="font-medium">{['一', '二', '三', '四', '五', '六', '日'][i]}</p>
                            {d.enabled && <p className="mt-0.5">{d.startTime}-{d.endTime}</p>}
                            {!d.enabled && <p className="mt-0.5">休息</p>}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center gap-4 text-[11px] text-blue-600">
                      <span>时区: {showAgentDetail.workSchedule.timezone}</span>
                      {showAgentDetail.workSchedule.holidayMode && (
                        <span>节假日: {showAgentDetail.workSchedule.holidayMode === 'always_on' ? '始终在线' : showAgentDetail.workSchedule.holidayMode === 'always_off' ? '始终休息' : '按排班'}</span>
                      )}
                    </div>
                    {showAgentDetail.workSchedule.offlineMessage && (
                      <p className="text-[11px] text-gray-500 mt-1.5 italic">{t('claw.offlineMsg')}: {showAgentDetail.workSchedule.offlineMessage}</p>
                    )}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs text-gray-500 mb-1">Workspace</p>
                <p className="text-sm font-mono text-gray-700 bg-gray-50 rounded-lg p-3">{showAgentDetail.workspace}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-2">绑定技能 ({showAgentDetail.skillIds.length})</p>
                <div className="flex flex-wrap gap-2">
                  {showAgentDetail.skillIds.map(sid => {
                    const s = skills.find(sk => sk.id === sid);
                    return s ? (
                      <span key={sid} className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                        {s.emoji} {s.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-2">绑定渠道 ({showAgentDetail.channelIds.length})</p>
                <div className="flex flex-wrap gap-2">
                  {showAgentDetail.channelIds.map(cid => {
                    const c = channels.find(ch => ch.id === cid);
                    return c ? (
                      <span key={cid} className="text-xs bg-purple-50 text-purple-700 px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Radio size={10} /> {c.name}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between shrink-0">
              <button onClick={() => handleDeleteAgent(showAgentDetail.id)} className="flex items-center gap-1 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm transition-colors">
                <Trash2 size={14} /> {t('claw.delete')}
              </button>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowAgentDetail(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">
                  {t('claw.close')}
                </button>
                <button onClick={() => handleEditAgent(showAgentDetail)} className="flex items-center gap-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-colors">
                  <Edit3 size={14} /> {t('claw.edit')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Agent Modal */}
      {showCreateAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[800px] max-w-[90vw] max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Plus size={20} className="text-blue-600" />
                <h3 className="font-bold text-gray-800">新建代理</h3>
              </div>
              <button onClick={() => setShowCreateAgent(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-5">
              {/* Basic Info */}
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-800 mb-1">基本信息</h4>
                <p className="text-xs text-blue-600">命名、选择模型并设置代理的基本参数。</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.agentName')} <span className="text-red-500">*</span></label>
                  <input type="text" value={newAgent.name} onChange={(e) => setNewAgent(prev => ({ ...prev, name: e.target.value }))}
                    placeholder={t('claw.agentNamePlaceholder')} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.region')}</label>
                  <input type="text" value={newAgent.region} onChange={(e) => setNewAgent(prev => ({ ...prev, region: e.target.value }))}
                    placeholder={t('claw.regionPlaceholder')} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">模型</label>
                  <select value={newAgent.model} onChange={(e) => setNewAgent(prev => ({ ...prev, model: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100">
                    <option value="kimi-k2.5">kimi-k2.5</option>
                    <option value="deepseek-v3">deepseek-v3</option>
                    <option value="gpt-4o">gpt-4o</option>
                    <option value="claude-4-sonnet">claude-4-sonnet</option>
                    <option value="qwen-max">qwen-max</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Workspace 路径</label>
                  <input type="text" value={newAgent.workspace} onChange={(e) => setNewAgent(prev => ({ ...prev, workspace: e.target.value }))}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
              </div>

              {/* Identity & Prompt */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><MessageSquare size={16} className="text-gray-500" /> Prompt 配置</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Identity ({t('claw.identityDesc')})</label>
                    <input type="text" value={newAgent.identity} onChange={(e) => setNewAgent(prev => ({ ...prev, identity: e.target.value }))}
                      placeholder={t('claw.identityPlaceholder')}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">System Prompt (详细系统提示词)</label>
                    <textarea value={newAgent.systemPrompt} onChange={(e) => setNewAgent(prev => ({ ...prev, systemPrompt: e.target.value }))}
                      placeholder="详细描述代理的行为准则、回答风格、知识边界等..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 min-h-[100px] resize-none font-mono" rows={5} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">欢迎消息</label>
                    <input type="text" value={newAgent.welcomeMessage} onChange={(e) => setNewAgent(prev => ({ ...prev, welcomeMessage: e.target.value }))}
                      placeholder="用户首次进入时的问候语" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">兜底消息</label>
                    <input type="text" value={newAgent.fallbackMessage} onChange={(e) => setNewAgent(prev => ({ ...prev, fallbackMessage: e.target.value }))}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                  </div>
                </div>
              </div>

              {/* AI Parameters */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Thermometer size={16} className="text-gray-500" /> {t('claw.aiParams')}</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Temperature <span className="text-gray-400">({newAgent.temperature})</span></label>
                    <input type="range" min="0" max="2" step="0.1" value={newAgent.temperature}
                      onChange={(e) => setNewAgent(prev => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                      className="w-full accent-blue-600" />
                    <div className="flex justify-between text-[10px] text-gray-400"><span>{t('claw.precise')}</span><span>{t('claw.creative')}</span></div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Max Tokens</label>
                    <input type="number" value={newAgent.maxTokens} onChange={(e) => setNewAgent(prev => ({ ...prev, maxTokens: parseInt(e.target.value) || 4096 }))}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Top P <span className="text-gray-400">({newAgent.topP})</span></label>
                    <input type="range" min="0" max="1" step="0.05" value={newAgent.topP}
                      onChange={(e) => setNewAgent(prev => ({ ...prev, topP: parseFloat(e.target.value) }))}
                      className="w-full accent-blue-600" />
                  </div>
                </div>
              </div>

              {/* Skill Binding */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Puzzle size={16} className="text-gray-500" /> {t('claw.bindSkills')}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.enabled).map(skill => {
                    const isSelected = newAgent.skillIds.includes(skill.id);
                    return (
                      <button key={skill.id} onClick={() => {
                        setNewAgent(prev => ({
                          ...prev,
                          skillIds: isSelected ? prev.skillIds.filter(id => id !== skill.id) : [...prev.skillIds, skill.id],
                        }));
                      }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all border ${
                          isSelected ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-200'
                        }`}>
                        {isSelected && <Check size={12} />}
                        {skill.emoji} {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Channel Binding */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Radio size={16} className="text-gray-500" /> {t('claw.bindChannels')}</h4>
                <div className="flex flex-wrap gap-2">
                  {channels.map(ch => {
                    const isSelected = newAgent.channelIds.includes(ch.id);
                    return (
                      <button key={ch.id} onClick={() => {
                        setNewAgent(prev => ({
                          ...prev,
                          channelIds: isSelected ? prev.channelIds.filter(id => id !== ch.id) : [...prev.channelIds, ch.id],
                        }));
                      }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all border ${
                          isSelected ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-white text-gray-600 border-gray-200 hover:border-purple-200'
                        }`}>
                        {isSelected && <Check size={12} />}
                        <Radio size={10} /> {ch.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Schedule */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Clock size={16} className="text-gray-500" /> {t('claw.workTime')}</h4>
                <p className="text-xs text-gray-500 mb-3">{t('claw.workTimeDesc')}</p>
                <div className="space-y-3">
                  <div className="grid grid-cols-7 gap-2">
                    {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const).map((day, i) => {
                      const d = newAgent.workSchedule.days[day];
                      return (
                        <div key={day} className={`rounded-lg border p-2 text-center text-xs transition-all ${d.enabled ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                          <button onClick={() => {
                            const ws = { ...newAgent.workSchedule, days: { ...newAgent.workSchedule.days, [day]: { ...d, enabled: !d.enabled } } };
                            setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                          }} className={`font-medium w-full mb-1 ${d.enabled ? 'text-blue-700' : 'text-gray-400'}`}>
                            {[t('claw.mon'), t('claw.tue'), t('claw.wed'), t('claw.thu'), t('claw.fri'), t('claw.sat'), t('claw.sun')][i]}
                          </button>
                          {d.enabled && (
                            <div className="space-y-1">
                              <input type="time" value={d.startTime} onChange={(e) => {
                                const ws = { ...newAgent.workSchedule, days: { ...newAgent.workSchedule.days, [day]: { ...d, startTime: e.target.value } } };
                                setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                              }} className="w-full text-[10px] border border-blue-200 rounded px-1 py-0.5 text-center bg-white" />
                              <input type="time" value={d.endTime} onChange={(e) => {
                                const ws = { ...newAgent.workSchedule, days: { ...newAgent.workSchedule.days, [day]: { ...d, endTime: e.target.value } } };
                                setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                              }} className="w-full text-[10px] border border-blue-200 rounded px-1 py-0.5 text-center bg-white" />
                            </div>
                          )}
                          {!d.enabled && <p className="text-[10px] text-gray-400 mt-1">{t('claw.rest')}</p>}
                        </div>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: t('claw.preset918'), apply: () => {
                        const ws = JSON.parse(JSON.stringify(defaultWorkSchedule));
                        setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                      }},
                      { label: t('claw.preset724'), apply: () => {
                        const ws = JSON.parse(JSON.stringify(defaultWorkSchedule));
                        (['monday','tuesday','wednesday','thursday','friday','saturday','sunday'] as const).forEach(d => { ws.days[d] = { enabled: true, startTime: '00:00', endTime: '23:59' }; });
                        ws.holidayMode = 'always_on';
                        setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                      }},
                      { label: t('claw.preset83017'), apply: () => {
                        const ws = JSON.parse(JSON.stringify(defaultWorkSchedule));
                        (['monday','tuesday','wednesday','thursday','friday'] as const).forEach(d => { ws.days[d] = { enabled: true, startTime: '08:30', endTime: '17:30' }; });
                        setNewAgent(prev => ({ ...prev, workSchedule: ws }));
                      }},
                    ].map(preset => (
                      <button key={preset.label} onClick={preset.apply}
                        className="text-[10px] px-2 py-0.5 bg-gray-100 rounded text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.timezone')}</label>
                      <select value={newAgent.workSchedule.timezone} onChange={(e) => {
                        setNewAgent(prev => ({ ...prev, workSchedule: { ...prev.workSchedule, timezone: e.target.value } }));
                      }} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                        <option value="Asia/Shanghai">Asia/Shanghai</option>
                        <option value="UTC">UTC</option>
                        <option value="America/New_York">America/New_York</option>
                        <option value="Europe/London">Europe/London</option>
                        <option value="Asia/Tokyo">Asia/Tokyo</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.holidayMode')}</label>
                      <select value={newAgent.workSchedule.holidayMode || 'follow_schedule'} onChange={(e) => {
                        setNewAgent(prev => ({ ...prev, workSchedule: { ...prev.workSchedule, holidayMode: e.target.value as WorkSchedule['holidayMode'] } }));
                      }} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                        <option value="follow_schedule">{t('claw.followSchedule')}</option>
                        <option value="always_on">{t('claw.alwaysOnline')}</option>
                        <option value="always_off">{t('claw.alwaysRest')}</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.offlineReply')}</label>
                    <input type="text" value={newAgent.workSchedule.offlineMessage || ''} onChange={(e) => {
                      setNewAgent(prev => ({ ...prev, workSchedule: { ...prev.workSchedule, offlineMessage: e.target.value } }));
                    }} placeholder={t('claw.offlineReplyPlaceholder')}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0">
              <button onClick={() => setShowCreateAgent(false)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">{t('claw.cancel')}</button>
              <button onClick={handleCreateAgent} disabled={!newAgent.name.trim()}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  newAgent.name.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}>
                <Plus size={14} /> {t('claw.createAgent')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Channel Modal */}
      {showCreateChannel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[600px] max-w-[90vw] max-h-[80vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Unplug size={20} className="text-blue-600" />
                <h3 className="font-bold text-gray-800">接入新渠道</h3>
              </div>
              <button onClick={() => setShowCreateChannel(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">渠道类型</label>
                <div className="grid grid-cols-3 gap-3">
                  {([
                    { type: 'webchat', label: 'Web 在线客服', icon: Globe, color: 'text-blue-600 bg-blue-50 border-blue-200' },
                    { type: 'wechat', label: '微信', icon: MessageCircle, color: 'text-green-600 bg-green-50 border-green-200' },
                    { type: 'qqbot', label: 'QQ Bot', icon: Send, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
                    { type: 'telegram', label: 'Telegram', icon: Send, color: 'text-sky-600 bg-sky-50 border-sky-200' },
                    { type: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
                    { type: 'custom', label: '自定义', icon: Code, color: 'text-gray-600 bg-gray-50 border-gray-200' },
                  ] as const).map(item => (
                    <button key={item.type} onClick={() => setNewChannel(prev => ({ ...prev, type: item.type }))}
                      className={`flex items-center gap-2 p-3 rounded-lg border-2 text-sm transition-all ${
                        newChannel.type === item.type ? item.color + ' ring-2 ring-offset-1 ring-blue-200' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}>
                      <item.icon size={18} />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.channelName')} <span className="text-red-500">*</span></label>
                <input type="text" value={newChannel.name} onChange={(e) => setNewChannel(prev => ({ ...prev, name: e.target.value }))}
                  placeholder={t('claw.channelNamePlaceholder')} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">绑定代理</label>
                <select value={newChannel.agentId} onChange={(e) => setNewChannel(prev => ({ ...prev, agentId: e.target.value }))}
                  className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100">
                  <option value="">不绑定</option>
                  {agents.map(a => <option key={a.id} value={a.id}>{a.name} ({a.region || '通用'})</option>)}
                </select>
              </div>

              {/* Type-specific config */}
              {newChannel.type === 'webchat' && (
                <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-blue-700">Web 客服配置</p>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">嵌入域名白名单</label>
                    <input type="text" placeholder="example.com, app.example.com"
                      className="w-full border border-blue-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-400" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">按钮位置</label>
                    <select className="w-full border border-blue-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-400">
                      <option>右下角</option><option>左下角</option><option>自定义</option>
                    </select>
                  </div>
                </div>
              )}
              {newChannel.type === 'wechat' && (
                <div className="bg-green-50 border border-green-100 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-green-700">{t('claw.wechatOAConfig')}</p>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">AppID</label>
                    <input type="text" placeholder="wx..."
                      className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-green-400 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">AppSecret</label>
                    <input type="password" placeholder="****"
                      className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-green-400 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Token</label>
                    <input type="text" placeholder={t('claw.verifyToken')}
                      className="w-full border border-green-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-green-400 font-mono" />
                  </div>
                </div>
              )}
              {newChannel.type === 'qqbot' && (
                <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-indigo-700">{t('claw.qqBotConfig')}</p>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Bot AppID</label>
                    <input type="text" placeholder="Bot AppID"
                      className="w-full border border-indigo-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-400 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Bot Secret</label>
                    <input type="password" placeholder="****"
                      className="w-full border border-indigo-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-indigo-400 font-mono" />
                  </div>
                </div>
              )}
              {newChannel.type === 'telegram' && (
                <div className="bg-sky-50 border border-sky-100 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-sky-700">{t('claw.telegramConfig')}</p>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Bot Token</label>
                    <input type="text" placeholder="123456:ABC-DEF..."
                      className="w-full border border-sky-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-sky-400 font-mono" />
                  </div>
                </div>
              )}
              {newChannel.type === 'custom' && (
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
                  <p className="text-xs font-medium text-gray-700">{t('claw.customWebhook')}</p>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Webhook URL</label>
                    <input type="text" placeholder="https://..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-400 font-mono" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">{t('claw.authHeader')}</label>
                    <input type="text" placeholder="Authorization: Bearer ..."
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-blue-400 font-mono" />
                  </div>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0">
              <button onClick={() => setShowCreateChannel(false)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">{t('claw.cancel')}</button>
              <button onClick={handleCreateChannel} disabled={!newChannel.name.trim()}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  newChannel.name.trim() ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}>
                <Plus size={14} /> {t('claw.connectChannel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Agent Modal */}
      {editingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[850px] max-w-[90vw] max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 size={20} className="text-blue-600" />
                <h3 className="font-bold text-gray-800">编辑代理 - {editingAgent.name}</h3>
              </div>
              <button onClick={() => setEditingAgent(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-5">
              {/* Basic Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">代理名称</label>
                  <input type="text" value={editingAgent.name} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">区域</label>
                  <input type="text" value={editingAgent.region || ''} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, region: e.target.value } : null)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">模型</label>
                  <select value={editingAgent.model} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, model: e.target.value } : null)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100">
                    <option value="kimi-k2.5">kimi-k2.5</option>
                    <option value="deepseek-v3">deepseek-v3</option>
                    <option value="gpt-4o">gpt-4o</option>
                    <option value="claude-4-sonnet">claude-4-sonnet</option>
                    <option value="qwen-max">qwen-max</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Workspace 路径</label>
                  <input type="text" value={editingAgent.workspace} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, workspace: e.target.value } : null)}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                </div>
              </div>

              {/* Prompt Config */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><MessageSquare size={16} className="text-gray-500" /> {t('claw.promptConfig')}</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Identity</label>
                    <input type="text" value={editingAgent.identity} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, identity: e.target.value } : null)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">System Prompt</label>
                    <textarea value={editingAgent.systemPrompt || ''} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, systemPrompt: e.target.value } : null)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100 min-h-[100px] resize-none font-mono" rows={5} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.welcomeMsg')}</label>
                      <input type="text" value={editingAgent.welcomeMessage || ''} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, welcomeMessage: e.target.value } : null)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.fallbackMsg')}</label>
                      <input type="text" value={editingAgent.fallbackMessage || ''} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, fallbackMessage: e.target.value } : null)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Parameters */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Thermometer size={16} className="text-gray-500" /> {t('claw.aiParams')}</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Temperature <span className="text-gray-400">({editingAgent.temperature ?? 0.7})</span></label>
                    <input type="range" min="0" max="2" step="0.1" value={editingAgent.temperature ?? 0.7}
                      onChange={(e) => setEditingAgent(prev => prev ? { ...prev, temperature: parseFloat(e.target.value) } : null)}
                      className="w-full accent-blue-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Max Tokens</label>
                    <input type="number" value={editingAgent.maxTokens ?? 4096} onChange={(e) => setEditingAgent(prev => prev ? { ...prev, maxTokens: parseInt(e.target.value) || 4096 } : null)}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm font-mono focus:outline-none focus:border-blue-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Top P <span className="text-gray-400">({editingAgent.topP ?? 0.9})</span></label>
                    <input type="range" min="0" max="1" step="0.05" value={editingAgent.topP ?? 0.9}
                      onChange={(e) => setEditingAgent(prev => prev ? { ...prev, topP: parseFloat(e.target.value) } : null)}
                      className="w-full accent-blue-600" />
                  </div>
                </div>
              </div>

              {/* Skill Binding */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Puzzle size={16} className="text-gray-500" /> {t('claw.bindSkills')}</h4>
                <div className="flex flex-wrap gap-2">
                  {skills.filter(s => s.enabled).map(skill => {
                    const isSelected = editingAgent.skillIds.includes(skill.id);
                    return (
                      <button key={skill.id} onClick={() => {
                        setEditingAgent(prev => prev ? {
                          ...prev,
                          skillIds: isSelected ? prev.skillIds.filter(id => id !== skill.id) : [...prev.skillIds, skill.id],
                        } : null);
                      }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all border ${
                          isSelected ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white text-gray-600 border-gray-200 hover:border-blue-200'
                        }`}>
                        {isSelected && <Check size={12} />}
                        {skill.emoji} {skill.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Channel Binding */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Radio size={16} className="text-gray-500" /> {t('claw.bindChannels')}</h4>
                <div className="flex flex-wrap gap-2">
                  {channels.map(ch => {
                    const isSelected = editingAgent.channelIds.includes(ch.id);
                    return (
                      <button key={ch.id} onClick={() => {
                        setEditingAgent(prev => prev ? {
                          ...prev,
                          channelIds: isSelected ? prev.channelIds.filter(id => id !== ch.id) : [...prev.channelIds, ch.id],
                        } : null);
                      }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all border ${
                          isSelected ? 'bg-purple-50 text-purple-700 border-purple-200' : 'bg-white text-gray-600 border-gray-200 hover:border-purple-200'
                        }`}>
                        {isSelected && <Check size={12} />}
                        <Radio size={10} /> {ch.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Work Schedule */}
              <div className="border-t border-gray-100 pt-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2"><Clock size={16} className="text-blue-500" /> {t('claw.workTime')}</h4>
                <p className="text-xs text-gray-500 mb-3">{t('claw.workTimeDesc')}</p>
                {(() => {
                  const schedule = editingAgent.workSchedule || JSON.parse(JSON.stringify(defaultWorkSchedule));
                  const updateSchedule = (newSchedule: WorkSchedule) => {
                    setEditingAgent(prev => prev ? { ...prev, workSchedule: newSchedule } : null);
                  };
                  return (
                    <div className="space-y-3">
                      <div className="grid grid-cols-7 gap-2">
                        {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const).map((day, i) => {
                          const d = schedule.days[day];
                          return (
                            <div key={day} className={`rounded-lg border p-2 text-center text-xs transition-all ${d.enabled ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'}`}>
                              <button onClick={() => {
                                updateSchedule({ ...schedule, days: { ...schedule.days, [day]: { ...d, enabled: !d.enabled } } });
                              }} className={`font-medium w-full mb-1 ${d.enabled ? 'text-blue-700' : 'text-gray-400'}`}>
                                {['一', '二', '三', '四', '五', '六', '日'][i]}
                              </button>
                              {d.enabled && (
                                <div className="space-y-1">
                                  <input type="time" value={d.startTime} onChange={(e) => {
                                    updateSchedule({ ...schedule, days: { ...schedule.days, [day]: { ...d, startTime: e.target.value } } });
                                  }} className="w-full text-[10px] border border-blue-200 rounded px-1 py-0.5 text-center bg-white" />
                                  <input type="time" value={d.endTime} onChange={(e) => {
                                    updateSchedule({ ...schedule, days: { ...schedule.days, [day]: { ...d, endTime: e.target.value } } });
                                  }} className="w-full text-[10px] border border-blue-200 rounded px-1 py-0.5 text-center bg-white" />
                                </div>
                              )}
                              {!d.enabled && <p className="text-[10px] text-gray-400 mt-1">{t('claw.rest')}</p>}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          { label: t('claw.preset918'), apply: () => updateSchedule(JSON.parse(JSON.stringify(defaultWorkSchedule))) },
                          { label: t('claw.preset724'), apply: () => {
                            const ws = JSON.parse(JSON.stringify(defaultWorkSchedule));
                            (['monday','tuesday','wednesday','thursday','friday','saturday','sunday'] as const).forEach(d => { ws.days[d] = { enabled: true, startTime: '00:00', endTime: '23:59' }; });
                            ws.holidayMode = 'always_on';
                            updateSchedule(ws);
                          }},
                        ].map(preset => (
                          <button key={preset.label} onClick={preset.apply}
                            className="text-[10px] px-2 py-0.5 bg-gray-100 rounded text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors">
                            {preset.label}
                          </button>
                        ))}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.timezone')}</label>
                          <select value={schedule.timezone} onChange={(e) => updateSchedule({ ...schedule, timezone: e.target.value })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                            <option value="Asia/Shanghai">Asia/Shanghai</option>
                            <option value="UTC">UTC</option>
                            <option value="America/New_York">America/New_York</option>
                            <option value="Europe/London">Europe/London</option>
                            <option value="Asia/Tokyo">Asia/Tokyo</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.holidayMode')}</label>
                          <select value={schedule.holidayMode || 'follow_schedule'} onChange={(e) => updateSchedule({ ...schedule, holidayMode: e.target.value as WorkSchedule['holidayMode'] })}
                            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400">
                            <option value="follow_schedule">{t('claw.followSchedule')}</option>
                            <option value="always_on">{t('claw.alwaysOnline')}</option>
                            <option value="always_off">{t('claw.alwaysRest')}</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">{t('claw.offlineReply')}</label>
                        <input type="text" value={schedule.offlineMessage || ''} onChange={(e) => updateSchedule({ ...schedule, offlineMessage: e.target.value })}
                          placeholder={t('claw.offlineReplyPlaceholder')}
                          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-400" />
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between shrink-0">
              <button onClick={() => handleDeleteAgent(editingAgent.id)} className="flex items-center gap-1 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm transition-colors">
                <Trash2 size={14} /> {t('claw.deleteAgent')}
              </button>
              <div className="flex items-center gap-2">
                <button onClick={() => setEditingAgent(null)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">{t('claw.cancel')}</button>
                <button onClick={handleSaveAgent}
                  className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  <Check size={14} /> {t('claw.saveChanges')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Skill Modal */}
      {showCustomSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-[750px] max-w-[90vw] max-h-[85vh] flex flex-col">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <FolderGit2 size={20} className="text-orange-500" />
                <h3 className="font-bold text-gray-800">自定义接入 Skill</h3>
              </div>
              <button onClick={() => setShowCustomSkill(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-auto p-6 space-y-5">
              <div className="bg-orange-50 border border-orange-100 rounded-lg p-4">
                <p className="text-sm text-orange-800">
                  接入自己开发的 Skill。每个 Skill 是一个目录，包含 <code className="bg-orange-100 px-1 rounded text-xs">SKILL.md</code> 文件（YAML frontmatter + 指令内容），可选包含辅助脚本 <code className="bg-orange-100 px-1 rounded text-xs">scripts/</code> 目录。
                </p>
              </div>

              {/* Method tabs */}
              <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                {([
                  { id: 'manual', label: '手写 SKILL.md', icon: FileCode2 },
                  { id: 'directory', label: '本地目录', icon: FolderGit2 },
                  { id: 'git', label: 'Git 仓库', icon: GitBranch },
                ] as const).map(m => (
                  <button key={m.id} onClick={() => setCustomSkillMethod(m.id)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all flex-1 justify-center ${
                      customSkillMethod === m.id ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                    }`}>
                    <m.icon size={14} />
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">技能名称 <span className="text-red-500">*</span></label>
                  <input type="text" value={customSkillForm.name} onChange={(e) => setCustomSkillForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="my-custom-skill" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                  <input type="text" value={customSkillForm.description} onChange={(e) => setCustomSkillForm(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="技能功能描述" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100" />
                </div>
              </div>

              {customSkillMethod === 'directory' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">本地技能目录路径</label>
                    <input type="text" value={customSkillForm.directory} onChange={(e) => setCustomSkillForm(prev => ({ ...prev, directory: e.target.value }))}
                      placeholder="/path/to/your-skill/ (包含 SKILL.md)" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100" />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 space-y-1">
                    <p className="font-medium text-gray-700">{t('claw.dirStructure')}：</p>
                    <pre className="font-mono text-gray-600 bg-gray-100 rounded p-2">your-skill/
├── SKILL.md          # {t('claw.required')}: {t('claw.skillDefinition')}
├── scripts/          # {t('claw.optional')}: {t('claw.helperScripts')}
│   └── run.sh
└── resources/        # {t('claw.optional')}: {t('claw.resourceFiles')}</pre>
                    <p>Skill 目录会被符号链接到 <code className="bg-gray-100 px-1 rounded">~/.openclaw/skills/</code></p>
                  </div>
                </div>
              )}

              {customSkillMethod === 'git' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Git 仓库 URL</label>
                    <input type="text" value={customSkillForm.gitUrl} onChange={(e) => setCustomSkillForm(prev => ({ ...prev, gitUrl: e.target.value }))}
                      placeholder="https://github.com/your-org/your-skill.git" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">分支</label>
                    <input type="text" value={customSkillForm.gitBranch} onChange={(e) => setCustomSkillForm(prev => ({ ...prev, gitBranch: e.target.value }))}
                      placeholder="main" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm font-mono focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100" />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500">
                    <p>仓库将被克隆到 <code className="bg-gray-100 px-1 rounded">~/.openclaw/skills/</code> 目录下，确保仓库根目录包含 <code className="bg-gray-100 px-1 rounded">SKILL.md</code> 文件。</p>
                  </div>
                </div>
              )}

              {customSkillMethod === 'manual' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('claw.skillMdContent')}</label>
                    <textarea value={customSkillForm.skillMdContent}
                      onChange={(e) => setCustomSkillForm(prev => ({ ...prev, skillMdContent: e.target.value }))}
                      className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-xs font-mono focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-100 min-h-[240px] resize-none bg-gray-900 text-gray-100 leading-relaxed"
                      spellCheck={false} rows={12} />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-xs text-gray-500 space-y-2">
                    <p className="font-medium text-gray-700">SKILL.md 规范：</p>
                    <ul className="space-y-1 list-disc list-inside">
                      <li><strong>YAML Frontmatter</strong>（必选）：name, description</li>
                      <li><strong>可选字段</strong>：homepage, user-invocable, disable-model-invocation</li>
                      <li><strong>metadata.openclaw</strong>：emoji, requires (bins/env/config), primaryEnv, install, os</li>
                      <li><strong>指令内容</strong>：frontmatter 之后的 Markdown 内容，描述技能的功能和使用方式</li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0">
              <button onClick={() => setShowCustomSkill(false)} className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm hover:bg-gray-200">{t('claw.cancel')}</button>
              <button onClick={handleInstallCustomSkill} disabled={!customSkillForm.name.trim()}
                className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  customSkillForm.name.trim() ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}>
                <Download size={14} /> {t('claw.installSkill')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
