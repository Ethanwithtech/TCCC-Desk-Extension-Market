import React, { useState } from 'react';
import { Smartphone, Layout, MessageCircle, Copy, Plus, X, Bot, Settings, ChevronRight, ChevronLeft, ChevronDown, ChevronUp, Image as ImageIcon, ExternalLink, Info, Check, Server, Ban } from 'lucide-react';
import { Robot, ChatSettingsProfile } from '../types';

interface UserConfigPageProps {
  robots: Robot[];
  chatProfiles: ChatSettingsProfile[];
}

interface WebTerminal {
  id: string;
  name: string;
  appId: string;
  lang: string;
  update: string;
  boundRobotId: string | null; // null = not configured, 'disabled' = explicitly disabled, uuid = bound
  boundSettingId: string | null;
}

interface AppEntry {
  id: string;
  name: string;
  entryId: string;
  // Robot binding is now handled in the list view via binding modal
  boundRobotId: string | null;
  boundSettingId: string | null;
  language: string;
  robotEnabled: boolean; // Keep track of enabled status for display
}

export const UserConfigPage: React.FC<UserConfigPageProps> = ({ robots, chatProfiles }) => {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'web' | 'app'>('web');
  const [viewMode, setViewMode] = useState<'list' | 'edit'>('list');

  // Modal State
  const [activeModal, setActiveModal] = useState<'none' | 'bindRobot' | 'bindConfig'>('none');
  const [bindTarget, setBindTarget] = useState<{id: string, type: 'web' | 'app'} | null>(null);
  const [tempSelectedRobotType, setTempSelectedRobotType] = useState<'internal' | 'external'>('internal');

  // Mock Data for Web Terminals
  const [terminals, setTerminals] = useState<WebTerminal[]>([
    { 
      id: 't1', 
      name: '1网站渠道(Dev)', 
      appId: '0d00bf8cb8e43aa9ea6d76b7a3a5c00e', 
      lang: '简体中文 (默认兜底)、English', 
      update: '2025/12/25 09:07:25', 
      boundRobotId: robots[0]?.id || 'int-default', 
      boundSettingId: chatProfiles[0]?.id || 'cs-1' 
    },
    { id: 't2', name: '智能客服', appId: '17aa2c5836b84b39716eb6b9b6349e86', lang: '简体中文 (默认兜底)、日本語...', update: '2025/12/25 09:07:25', boundRobotId: null, boundSettingId: null },
    { id: 't3', name: 'dra-test2', appId: '19c6c840fb9056d8fbf035d608c3fd37', lang: '简体中文 (默认兜底)', update: '2025/12/25 09:07:25', boundRobotId: null, boundSettingId: null },
  ]);

  // Mock Data for App Entries
  const [appEntries, setAppEntries] = useState<AppEntry[]>([
    { 
      id: 'ae-1', 
      name: '默认咨询入口', 
      entryId: '@customer_service_account', 
      boundRobotId: robots[0]?.id || 'int-default',
      boundSettingId: chatProfiles[0]?.id || 'cs-1',
      language: '简体中文(默认兜底)',
      robotEnabled: true
    }
  ]);

  // Editing State
  const [editingEntry, setEditingEntry] = useState<AppEntry | null>(null);
  const [tempEntryName, setTempEntryName] = useState('');
  const [tempEntryId, setTempEntryId] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // --- Handlers ---

  const handleSidebarClick = (tab: 'web' | 'app') => {
    setActiveTab(tab);
    setViewMode('list');
  };

  const handleEditAppEntry = (entry?: AppEntry) => {
    if (entry) {
      setEditingEntry(entry);
      setTempEntryName(entry.name);
      setTempEntryId(entry.entryId);
    } else {
      // Create new
      setEditingEntry(null);
      setTempEntryName('');
      setTempEntryId('');
    }
    setViewMode('edit');
  };

  const handleSaveAppEntry = () => {
    if (!tempEntryName) {
      alert('请输入咨询入口名称');
      return;
    }

    const newEntry: AppEntry = {
      id: editingEntry ? editingEntry.id : `ae-${Date.now()}`,
      name: tempEntryName,
      entryId: tempEntryId || `entry_${Date.now()}`,
      // Preserve existing bindings or set default if new
      boundRobotId: editingEntry ? editingEntry.boundRobotId : (robots[0]?.id || null),
      boundSettingId: editingEntry ? editingEntry.boundSettingId : (chatProfiles[0]?.id || null),
      language: '简体中文(默认兜底)',
      robotEnabled: true // Default enabled
    };

    if (editingEntry) {
      setAppEntries(prev => prev.map(e => e.id === editingEntry.id ? newEntry : e));
    } else {
      setAppEntries(prev => [...prev, newEntry]);
    }
    setViewMode('list');
  };

  const handleDeleteAppEntry = (id: string) => {
    if (window.confirm('确定要删除此入口吗？')) {
      setAppEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  // --- Binding Handlers ---

  const openBindRobotModal = (id: string, type: 'web' | 'app') => {
    setBindTarget({ id, type });
    // Reset to internal tab by default
    setTempSelectedRobotType('internal');
    setActiveModal('bindRobot');
  };

  const openBindConfigModal = (id: string, type: 'web' | 'app') => {
    setBindTarget({ id, type });
    setActiveModal('bindConfig');
  };

  const handleConfirmBindRobot = (robotId: string) => {
    if (!bindTarget) return;
    
    if (bindTarget.type === 'web') {
      setTerminals(prev => prev.map(t => t.id === bindTarget.id ? { ...t, boundRobotId: robotId } : t));
    } else {
      setAppEntries(prev => prev.map(e => e.id === bindTarget.id ? { ...e, boundRobotId: robotId } : e));
    }
    setActiveModal('none');
    setBindTarget(null);
  };

  const handleConfirmBindConfig = (configId: string) => {
    if (!bindTarget) return;

    if (bindTarget.type === 'web') {
      setTerminals(prev => prev.map(t => t.id === bindTarget.id ? { ...t, boundSettingId: configId } : t));
    } else {
      setAppEntries(prev => prev.map(e => e.id === bindTarget.id ? { ...e, boundSettingId: configId } : e));
    }
    setActiveModal('none');
    setBindTarget(null);
  };

  // --- Render Modals ---

  const renderRobotBindingModal = () => {
    if (activeModal !== 'bindRobot') return null;
    
    const filteredRobots = robots.filter(r => r.type === tempSelectedRobotType);

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-lg shadow-xl w-[500px] overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">选择绑定机器人</h3>
            <button onClick={() => setActiveModal('none')} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          </div>
          
          <div className="p-6">
            {/* Special Option: Disable Robot */}
            <button
               onClick={() => handleConfirmBindRobot('disabled')}
               className="w-full text-left px-4 py-3 mb-4 rounded-lg border border-red-100 bg-red-50 hover:bg-red-100 hover:border-red-200 transition-all flex items-center justify-between group"
             >
                <div className="flex items-center text-red-600">
                   <Ban size={18} className="mr-3" />
                   <span className="font-medium">不启用机器人</span>
                </div>
             </button>

            {/* Type Switcher */}
            <div className="flex bg-gray-100 p-1 rounded-lg mb-4">
               <button 
                 onClick={() => setTempSelectedRobotType('internal')}
                 className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${tempSelectedRobotType === 'internal' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 Desk智能机器人
               </button>
               <button 
                 onClick={() => setTempSelectedRobotType('external')}
                 className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${tempSelectedRobotType === 'external' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
               >
                 第三方机器人
               </button>
            </div>

            {/* Robot List */}
            <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
               {filteredRobots.length > 0 ? (
                 filteredRobots.map(robot => (
                   <button
                     key={robot.id}
                     onClick={() => handleConfirmBindRobot(robot.id)}
                     className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
                   >
                      <div className="flex items-center">
                         <Bot size={18} className={`mr-3 ${tempSelectedRobotType === 'internal' ? 'text-blue-500' : 'text-purple-500'}`} />
                         <span className="font-medium text-gray-700">{robot.name}</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 text-blue-600 text-xs font-bold">
                         选择
                      </div>
                   </button>
                 ))
               ) : (
                 <div className="text-center py-8 text-gray-400 text-sm">
                    暂无{tempSelectedRobotType === 'internal' ? 'Desk智能' : '第三方'}机器人
                 </div>
               )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderConfigBindingModal = () => {
    if (activeModal !== 'bindConfig') return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="bg-white rounded-lg shadow-xl w-[500px] overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <h3 className="font-bold text-gray-800">选择会话配置</h3>
            <button onClick={() => setActiveModal('none')} className="text-gray-400 hover:text-gray-600">
              <X size={20} />
            </button>
          </div>
          
          <div className="p-6">
            <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
               {chatProfiles.length > 0 ? (
                 chatProfiles.map(profile => (
                   <button
                     key={profile.id}
                     onClick={() => handleConfirmBindConfig(profile.id)}
                     className="w-full text-left px-4 py-3 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-between group"
                   >
                      <div className="flex items-center">
                         <MessageCircle size={18} className="mr-3 text-green-500" />
                         <span className="font-medium text-gray-700">{profile.name}</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 text-blue-600 text-xs font-bold">
                         选择
                      </div>
                   </button>
                 ))
               ) : (
                 <div className="text-center py-8 text-gray-400 text-sm">暂无会话配置</div>
               )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- Render Functions ---

  const renderRobotColumn = (boundId: string | null, id: string, type: 'web' | 'app') => {
    if (boundId === 'disabled') {
       return (
         <div className="flex items-center group">
           <Ban size={14} className="mr-2 text-gray-400"/>
           <span className="text-gray-400 mr-2">不启用</span>
           <button 
             onClick={() => openBindRobotModal(id, type)}
             className="text-blue-600 opacity-0 group-hover:opacity-100 hover:bg-blue-50 p-1 rounded transition-all"
             title="切换机器人"
           >
             <Settings size={12} />
           </button>
         </div>
       );
    }

    const robot = robots.find(r => r.id === boundId);
    
    if (!boundId) {
       return (
         <button 
           onClick={() => openBindRobotModal(id, type)}
           className="text-blue-600 hover:text-blue-700 text-xs bg-blue-50 px-3 py-1.5 rounded border border-blue-100 flex items-center transition-colors"
         >
           <Plus size={12} className="mr-1"/> 绑定机器人
         </button>
       );
    }

    return (
      <div className="flex items-center group">
         <Bot size={14} className="mr-2 text-gray-400"/>
         <span className="text-gray-700 mr-2">{robot ? robot.name : '未知机器人'}</span>
         <button 
           onClick={() => openBindRobotModal(id, type)}
           className="text-blue-600 opacity-0 group-hover:opacity-100 hover:bg-blue-50 p-1 rounded transition-all"
           title="切换机器人"
         >
           <Settings size={12} />
         </button>
      </div>
    );
  };

  const renderConfigColumn = (boundId: string | null, id: string, type: 'web' | 'app') => {
    const profile = chatProfiles.find(p => p.id === boundId);

    if (!boundId) {
      return (
        <button 
          onClick={() => openBindConfigModal(id, type)}
          className="text-blue-600 hover:text-blue-700 text-xs bg-blue-50 px-3 py-1.5 rounded border border-blue-100 flex items-center transition-colors"
        >
          <Plus size={12} className="mr-1"/> 绑定配置
        </button>
      );
    }

    return (
      <div className="flex items-center group">
         <MessageCircle size={14} className="mr-2 text-gray-400"/>
         <span className="text-gray-700 mr-2">{profile ? profile.name : '未知配置'}</span>
         <button 
            onClick={() => openBindConfigModal(id, type)}
            className="text-blue-600 opacity-0 group-hover:opacity-100 hover:bg-blue-50 p-1 rounded transition-all"
            title="切换配置"
          >
            <Settings size={12} />
         </button>
      </div>
    );
  };

  const renderWebListView = () => {
    const showRobotCol = robots.length >= 2;
    const showConfigCol = chatProfiles.length >= 2;

    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm min-h-[500px]">
        <div className="p-6 border-b border-gray-100 flex items-center space-x-4">
          <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 flex items-center shadow-sm">
            <Plus size={16} className="mr-1" />
            新建渠道
          </button>
        </div>

        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-xs uppercase">
              <th className="px-6 py-4 font-medium">网页名称</th>
              <th className="px-6 py-4 font-medium">webAppId</th>
              {showRobotCol && <th className="px-6 py-4 font-medium">智能机器人</th>}
              {showConfigCol && <th className="px-6 py-4 font-medium">会话配置</th>}
              <th className="px-6 py-4 font-medium">语言</th>
              <th className="px-6 py-4 font-medium">更新时间</th>
              <th className="px-6 py-4 font-medium text-right">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {terminals.map(terminal => (
              <tr key={terminal.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-800 font-medium">
                  {terminal.name}
                </td>
                <td className="px-6 py-4 text-gray-500 font-mono flex items-center group max-w-[150px]">
                  <span className="truncate">{terminal.appId}</span>
                  <Copy size={12} className="ml-2 text-gray-300 opacity-0 group-hover:opacity-100 cursor-pointer hover:text-blue-600 flex-shrink-0" />
                </td>
                
                {showRobotCol && (
                  <td className="px-6 py-4">
                     {renderRobotColumn(terminal.boundRobotId, terminal.id, 'web')}
                  </td>
                )}

                {showConfigCol && (
                  <td className="px-6 py-4">
                     {renderConfigColumn(terminal.boundSettingId, terminal.id, 'web')}
                  </td>
                )}

                <td className="px-6 py-4 text-gray-500 max-w-[150px] truncate" title={terminal.lang}>
                  {terminal.lang}
                </td>
                <td className="px-6 py-4 text-gray-500 whitespace-nowrap text-xs">{terminal.update}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end space-x-3 text-xs">
                    <button className="text-blue-600 hover:underline">部署</button>
                    <button className="text-blue-600 hover:underline">编辑</button>
                    <button className="text-red-500 hover:underline">删除</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderAppListView = () => {
    const showRobotCol = robots.length >= 2;
    const showConfigCol = chatProfiles.length >= 2;

    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 min-h-[600px]">
         {/* App Info Header */}
         <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-800 mb-2">应用</h2>
            <div className="flex items-center text-sm text-gray-500 space-x-4 mb-4">
               <span>通过 SDK 将智能客服接入您的应用</span>
               <a href="#" className="text-blue-600 hover:underline flex items-center">
                 查看接入指引 <ExternalLink size={12} className="ml-1" />
               </a>
            </div>
            <div className="flex items-center text-sm text-gray-500">
               SDKAppID: 1600096300 
               <Copy size={14} className="ml-2 cursor-pointer hover:text-gray-700" />
            </div>
         </div>

         {/* Add Button */}
         <div className="mb-6">
            <button 
              onClick={() => handleEditAppEntry()}
              className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
            >
              添加咨询入口
            </button>
         </div>

         {/* Entries List */}
         <div className="border-t border-gray-100">
            <div className="grid grid-cols-12 py-3 text-xs text-gray-400 font-medium border-b border-gray-100">
               <div className="col-span-2 pl-4">咨询入口名称</div>
               <div className="col-span-2">咨询入口 ID</div>
               {/* Adjust Grid Spans based on visible columns */}
               <div className={`${showRobotCol ? 'col-span-3' : 'col-span-0 hidden'}`}>智能机器人</div>
               <div className={`${showConfigCol ? 'col-span-2' : 'col-span-0 hidden'}`}>会话配置</div>
               <div className="col-span-2 text-right pr-4 ml-auto">操作</div>
            </div>
            
            <div className="divide-y divide-gray-50">
               {appEntries.map(entry => (
                 <div key={entry.id} className="grid grid-cols-12 py-4 text-sm text-gray-700 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-2 pl-4 flex items-center">
                       <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600 flex-shrink-0">
                          <ImageIcon size={16} />
                       </div>
                       <span className="font-medium truncate">{entry.name}</span>
                    </div>
                    <div className="col-span-2 flex items-center text-gray-500 font-mono text-xs truncate pr-2">
                       <span className="truncate">{entry.entryId}</span>
                       <Copy size={12} className="ml-2 cursor-pointer hover:text-blue-600 flex-shrink-0" />
                    </div>
                    
                    {/* Robot Binding */}
                    {showRobotCol && (
                      <div className="col-span-3 flex items-center pr-2">
                         {renderRobotColumn(entry.boundRobotId, entry.id, 'app')}
                      </div>
                    )}

                    {/* Config Binding */}
                    {showConfigCol && (
                      <div className="col-span-2 flex items-center pr-2">
                         {renderConfigColumn(entry.boundSettingId, entry.id, 'app')}
                      </div>
                    )}

                    <div className="col-span-2 text-right pr-4 space-x-3 ml-auto">
                       <button onClick={() => handleEditAppEntry(entry)} className="text-blue-600 hover:underline text-xs">编辑</button>
                       <button onClick={() => handleDeleteAppEntry(entry.id)} className="text-blue-600 hover:underline text-xs">删除</button>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </div>
    );
  };

  const renderAppEntryEditor = () => (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm min-h-[600px] animate-in fade-in slide-in-from-right-4 duration-300">
       {/* Header */}
       <div className="px-6 py-4 border-b border-gray-100 flex items-center">
          <button 
            onClick={() => setViewMode('list')}
            className="mr-3 p-2 hover:bg-gray-100 rounded-full text-gray-500"
          >
             <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-bold text-gray-800">{editingEntry ? '编辑咨询入口' : '添加咨询入口'}</h2>
       </div>

       <div className="p-8 max-w-4xl">
          {/* Language Section */}
          <div className="mb-8">
             <div className="flex items-center justify-between mb-4 cursor-pointer">
                <h3 className="text-base font-bold text-gray-800">语言</h3>
                <ChevronUp size={16} className="text-gray-400" />
             </div>
             
             <div className="space-y-6 pl-2">
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      默认兜底语言 <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6">
                      <div className="bg-gray-100 border border-gray-200 text-gray-500 px-3 py-2 rounded text-sm w-full">
                         简体中文
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      多语言 <Info size={14} className="ml-1 text-gray-400"/>
                      <span className="ml-1 text-orange-500">PRO</span>
                   </div>
                   <div className="col-span-6 flex items-center">
                      <div className="w-11 h-6 bg-gray-200 rounded-full p-1 cursor-pointer mr-3">
                         <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
                      </div>
                      <span className="text-xs text-gray-400">开启后，将自动识别客户语言并回复对应话术 <a className="text-blue-600 hover:underline">查看文档</a> 立即升级</span>
                   </div>
                </div>
             </div>
          </div>

          <hr className="border-gray-100 my-8" />

          {/* Basic Info Section */}
          <div className="mb-8">
             <div className="flex items-center justify-between mb-6 cursor-pointer">
                <h3 className="text-base font-bold text-gray-800">基础信息</h3>
                <ChevronUp size={16} className="text-gray-400" />
             </div>

             <div className="space-y-6 pl-2">
                {/* Avatar */}
                <div className="grid grid-cols-12 gap-8 items-start">
                   <div className="col-span-2 text-sm text-gray-600 pt-2 flex items-center">
                      咨询入口头像 <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6 flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                         <ImageIcon size={20} />
                      </div>
                      <button className="text-blue-600 text-sm hover:underline">修改</button>
                   </div>
                </div>

                {/* Name */}
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600">
                      咨询入口名称 <span className="text-red-500">*</span>
                   </div>
                   <div className="col-span-6">
                      <input 
                        type="text" 
                        value={tempEntryName}
                        onChange={(e) => setTempEntryName(e.target.value)}
                        placeholder="请输入咨询入口名称" 
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                      />
                   </div>
                </div>

                {/* ID */}
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      咨询入口 ID <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6">
                      <input 
                        type="text" 
                        value={tempEntryId}
                        onChange={(e) => setTempEntryId(e.target.value)}
                        placeholder="如: customer_service_01" 
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500 bg-gray-50" 
                      />
                   </div>
                </div>
             </div>
          </div>
          
          <hr className="border-gray-100 my-8" />

          {/* Advanced Settings */}
          <div>
             <div 
               className="flex items-center justify-between mb-6 cursor-pointer"
               onClick={() => setShowAdvanced(!showAdvanced)}
             >
                <h3 className="text-base font-bold text-gray-800">高级设置</h3>
                {showAdvanced ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
             </div>
             {showAdvanced && (
                <div className="pl-2 text-sm text-gray-400">
                   暂无高级配置项...
                </div>
             )}
          </div>

          <div className="mt-12 flex justify-start">
             <button 
               onClick={handleSaveAppEntry}
               className="px-8 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium shadow-sm transition-colors"
             >
               保存配置
             </button>
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar specific to this page */}
      <div className="w-56 bg-white border-r border-gray-200 pt-6 flex-shrink-0">
         <div className="px-5 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">自有终端</div>
         <div className="px-3">
           <div 
             onClick={() => handleSidebarClick('web')}
             className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer mb-1 transition-colors ${activeTab === 'web' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
           >
             <Layout size={18} className="mr-3" />
             网页/H5 (免开发)
           </div>
           <div 
             onClick={() => handleSidebarClick('app')}
             className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-colors ${activeTab === 'app' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
           >
             <Smartphone size={18} className="mr-3" />
             应用 (SDK轻量开发)
           </div>
         </div>

         <div className="px-5 mt-8 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">微信生态</div>
         <div className="px-3 space-y-1">
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> 微信小程序</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> 微信公众号</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> 微信客服</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
         </div>
      </div>

      {/* Main Table Content */}
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">用户端配置</h1>

        {activeTab === 'web' && renderWebListView()}
        {activeTab === 'app' && viewMode === 'list' && renderAppListView()}
        {activeTab === 'app' && viewMode === 'edit' && renderAppEntryEditor()}
        
        {/* Modals */}
        {renderRobotBindingModal()}
        {renderConfigBindingModal()}
      </div>
    </div>
  );
};