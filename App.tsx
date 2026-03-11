import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ExtensionCenterPage } from './pages/ExtensionCenter';
import { ExtensionDetailPage } from './pages/ExtensionDetail';
import { DashboardPage } from './pages/Dashboard';
import { UserConfigPage } from './pages/UserConfig';
import { WorkbenchSettingsPage } from './pages/WorkbenchSettings';
import { RealTimeMonitorPage } from './pages/RealTimeMonitor';
import { ChatSettingsPage } from './pages/ChatSettings';
import { SmartRobotList } from './pages/SmartRobotList';
import { SmartRobotDetail } from './pages/SmartRobotDetail';
import { Robot, AppState, ChatSettingsProfile } from './types';
import { X, Cloud, Server } from 'lucide-react';

// Mock empty pages for navigation demonstration
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-8 text-center text-gray-500 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
    <h2 className="text-3xl font-bold mb-4 text-gray-300">{title}</h2>
    <p>Page Content Placeholder</p>
  </div>
);

const App = () => {
  // Initial State: One Default Internal Robot
  const [appState, setAppState] = useState<AppState>({
    robots: [
      { 
        id: 'int-default', 
        name: 'Desk智能机器人', // Unified Name
        type: 'internal', 
        isEnabled: true, 
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        publishedAt: '2025-01-01 12:00:00',
        hasUnpublishedChanges: true
      }
    ],
    activeRobotId: 'int-default'
  });

  // Chat Settings Profiles State
  const [chatProfiles, setChatProfiles] = useState<ChatSettingsProfile[]>([
    { id: 'cs-1', name: '默认全局配置', updatedAt: '2025-01-07 10:00:00' }
  ]);

  const [currentPath, setCurrentPath] = useState(
    appState.robots.length === 1 ? `/robots/detail/${appState.robots[0].id}/basic` : '/robots'
  );

  // Manual Sidebar Collapse State
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // State for External Robot Editing Modal (Access from My Robots List)
  const [editingRobot, setEditingRobot] = useState<Robot | null>(null);

  // State for Creating External Robot Type Selection (Global Modal)
  const [showExternalTypeModal, setShowExternalTypeModal] = useState(false);

  const handleNavigate = (path: string) => {
    setCurrentPath(path);
  };

  const handleInstallExtension = (extensionId: string, name: string, description?: string, config?: any) => {
    // This logic handles adding an external robot from extension center
    const newRobot: Robot = {
      id: `ext-${Date.now()}`,
      name: name,
      description: description,
      type: 'external',
      extensionId: extensionId,
      provider: extensionId === 'tencent-cloud' ? '腾讯云' : '自建',
      isEnabled: false, // Default to false so user must enable it manually
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      publishedAt: '-'
    };
    setAppState(prev => ({
       ...prev, 
       robots: [newRobot, ...prev.robots]
    }));
    // Auto-expand sidebar when creating new content
    setIsSidebarCollapsed(false);
  };

  const handleCreateRobot = (type: 'internal' | 'external') => {
    // Auto-expand sidebar when creating new content
    setIsSidebarCollapsed(false);
    
    if (type === 'internal') {
      const newRobot: Robot = {
        id: `int-${Date.now()}`,
        name: 'Desk智能机器人', // Unified Name
        type: 'internal',
        isEnabled: false, // Default false
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        publishedAt: '-',
        hasUnpublishedChanges: true
      };
      setAppState(prev => ({ ...prev, robots: [newRobot, ...prev.robots] }));
      setCurrentPath(`/robots/detail/${newRobot.id}`);
    } else {
      // Show the modal to select type
      setShowExternalTypeModal(true);
    }
  };

  const handleExternalTypeSelect = (extensionId: string) => {
    setShowExternalTypeModal(false);
    setCurrentPath(`/extensions/detail/${extensionId}`);
  };

  const handleUpdateRobotName = (id: string, newName: string) => {
    setAppState(prev => ({
      ...prev,
      robots: prev.robots.map(r => r.id === id ? { ...r, name: newName } : r)
    }));
  };

  const handleToggleRobot = (id: string) => {
    setAppState(prev => {
      const target = prev.robots.find(r => r.id === id);
      if (!target) return prev;

      if (target.isEnabled) {
        return {
          ...prev,
          robots: prev.robots.map(r => r.id === id ? { ...r, isEnabled: false } : r)
        };
      } else {
        return {
          ...prev,
          robots: prev.robots.map(r => ({
             ...r,
             isEnabled: r.id === id 
          }))
        };
      }
    });
  };

  const handleDeleteRobot = (id: string) => {
    const robotToDelete = appState.robots.find(r => r.id === id);
    if (!robotToDelete) return;

    // Constraint: Must keep at least one internal robot
    if (robotToDelete.type === 'internal') {
      const internalCount = appState.robots.filter(r => r.type === 'internal').length;
      if (internalCount <= 1) {
        alert('必须保留至少一个内部机器人，无法删除。');
        return;
      }
    }

    if (!window.confirm(`确定要删除智能体 "${robotToDelete.name}" 吗？此操作不可恢复。`)) return;

    // 1. Calculate new robots list
    const newRobots = appState.robots.filter(r => r.id !== id);
    
    // 2. Logic: If only one robot remains, automatically switch to its detail view (Single Robot Mode)
    if (newRobots.length === 1) {
       const remainingRobot = newRobots[0];
       
       setAppState(prev => ({ 
          ...prev, 
          robots: newRobots,
          activeRobotId: remainingRobot.id
       }));

       // Force navigation to the single robot view
       setCurrentPath(`/robots/detail/${remainingRobot.id}/basic`);
    } else {
       // Otherwise just update the list
       setAppState(prev => ({ 
          ...prev, 
          robots: newRobots,
          // If we deleted the active one, fallback to the first one or null
          activeRobotId: prev.activeRobotId === id ? (newRobots[0]?.id || null) : prev.activeRobotId
       }));
    }
  };

  const handleCopyRobot = (id: string) => {
    const target = appState.robots.find(r => r.id === id);
    if (target) {
       const copy: Robot = {
          ...target,
          id: `${target.type}-${Date.now()}`,
          name: `${target.name} (副本)`,
          isEnabled: false,
          updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
          publishedAt: '-',
          hasUnpublishedChanges: true
       };
       setAppState(prev => ({ ...prev, robots: [copy, ...prev.robots] }));
       setIsSidebarCollapsed(false);
    }
  };

  const handleEditRobot = (id: string, type: 'internal' | 'external') => {
    if (type === 'internal') {
      setCurrentPath(`/robots/detail/${id}`);
    } else {
      const robot = appState.robots.find(r => r.id === id);
      if (robot) setEditingRobot(robot);
    }
  };

  const handleSaveExternalConfig = (newName: string) => {
    if (editingRobot) {
       handleUpdateRobotName(editingRobot.id, newName);
       setEditingRobot(null);
    }
  };

  // Chat Settings CRUD handlers
  const handleCreateChatProfile = () => {
    const newId = `cs-${Date.now()}`;
    const newProfile: ChatSettingsProfile = {
      id: newId,
      name: '新会话配置',
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setChatProfiles(prev => [newProfile, ...prev]);
    return newId;
  };

  const handleUpdateChatProfileName = (id: string, name: string) => {
    setChatProfiles(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  };

  const handleDeleteChatProfile = (id: string) => {
    // Constraint: Must keep at least one profile
    if (chatProfiles.length <= 1) {
      alert('必须保留至少一个会话配置，无法删除。');
      return;
    }
    
    if(!window.confirm('确定要删除此会话配置吗？')) return;

    setChatProfiles(prev => prev.filter(p => p.id !== id));
  };

  // Determine Layout State
  const isSingleRobotMode = appState.robots.length === 1;
  const effectiveSidebarCollapsed = isSidebarCollapsed; 
  const mainContentMargin = effectiveSidebarCollapsed ? 'ml-16' : 'ml-64';

  const renderContent = () => {
    if (currentPath.startsWith('/extensions/detail/')) {
       const extensionId = currentPath.split('/').pop() || '';
       const installedRobots = appState.robots.filter(r => r.extensionId === extensionId);
       
       return <ExtensionDetailPage 
                id={extensionId} 
                onInstall={(name) => handleInstallExtension(extensionId, name)} 
                installedRobots={installedRobots}
                onBack={() => setCurrentPath('/robots')}
                onNavigateToRobots={() => setCurrentPath('/robots')}
                onDeleteRobot={handleDeleteRobot}
                onUpdateRobot={handleUpdateRobotName}
              />;
    }

    if (currentPath.startsWith('/robots/detail/')) {
       const parts = currentPath.split('/');
       const robotId = parts[3];
       const tabId = parts[4] ? parts[4].replace('bot-', '') : 'basic';

       const robot = appState.robots.find(r => r.id === robotId);
       if (robot) {
         return <SmartRobotDetail 
                  robot={robot} 
                  allRobots={appState.robots.filter(r => r.type === 'internal')}
                  onUpdateName={(name) => handleUpdateRobotName(robot.id, name)}
                  onNavigateRobot={(id) => setCurrentPath(`/robots/detail/${id}`)}
                  onBack={() => setCurrentPath('/robots')}
                  activeTab={tabId}
                  showSidebar={!isSingleRobotMode} // CHANGED: Revert to only showing sidebar if NOT single robot mode
                />;
       }
    }

    switch (currentPath) {
      case '/robots':
        if (isSingleRobotMode) {
           const robot = appState.robots[0];
           return <SmartRobotDetail 
                    robot={robot}
                    allRobots={appState.robots.filter(r => r.type === 'internal')}
                    onUpdateName={(name) => handleUpdateRobotName(robot.id, name)}
                    onNavigateRobot={(id) => setCurrentPath(`/robots/detail/${id}`)}
                    onBack={() => {}}
                    activeTab='basic'
                    showSidebar={false}
                  />;
        }

        return <SmartRobotList 
                 robots={appState.robots} 
                 onNavigateCreate={handleCreateRobot}
                 onNavigateDetail={(id) => setCurrentPath(`/extensions/detail/${id}`)} // Navigate to extension detail for external types
                 onEditRobot={handleEditRobot}
                 onToggleRobot={handleToggleRobot}
                 onDeleteRobot={handleDeleteRobot}
                 onCopyRobot={handleCopyRobot}
               />;
      case '/extensions':
        return <ExtensionCenterPage 
                 onNavigateDetail={(id) => setCurrentPath(`/extensions/detail/${id}`)} 
                 externalRobots={appState.robots.filter(r => r.type === 'external')} 
               />;
      case '/settings/chat':
        return <ChatSettingsPage 
                 profiles={chatProfiles}
                 onCreate={handleCreateChatProfile}
                 onUpdateName={handleUpdateChatProfileName}
                 onDelete={handleDeleteChatProfile}
               />;
      case '/data/analysis':
        return <DashboardPage />;
      case '/data/monitor':
        return <RealTimeMonitorPage />;
      case '/workbench-settings':
        return <WorkbenchSettingsPage />;
      case '/user-config':
        return <UserConfigPage 
                 robots={appState.robots}
                 chatProfiles={chatProfiles}
               />;
      case '/workbench':
        return <PlaceholderPage title="工作台消息" />;
      case '/team/members':
        return <PlaceholderPage title="团队成员" />;
      case '/settings/dev':
        return <PlaceholderPage title="开发者设置" />;
      default:
        if (isSingleRobotMode && currentPath === '/') {
           const robot = appState.robots[0];
           return <SmartRobotDetail 
                    robot={robot}
                    allRobots={appState.robots.filter(r => r.type === 'internal')}
                    onUpdateName={(name) => handleUpdateRobotName(robot.id, name)}
                    onNavigateRobot={(id) => setCurrentPath(`/robots/detail/${id}`)}
                    onBack={() => {}}
                    activeTab='basic'
                    showSidebar={false}
                  />;
        }
        return <PlaceholderPage title={currentPath} />;
    }
  };

  return (
    <div className="font-sans text-gray-900 bg-gray-50 min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1 pt-16">
        <Sidebar 
          currentPath={currentPath} 
          onNavigate={handleNavigate} 
          collapsed={effectiveSidebarCollapsed}
          setCollapsed={setIsSidebarCollapsed}
          robots={appState.robots}
          onCreateRobot={handleCreateRobot}
        />
        <main 
          className={`flex-1 h-[calc(100vh-64px)] overflow-auto relative transition-all duration-300 ${mainContentMargin}`}
        >
          {renderContent()}
        </main>
      </div>

      {/* External Robot Type Selection Modal (Global) */}
      {showExternalTypeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white rounded-lg shadow-xl w-[600px] overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                 <h3 className="font-bold text-gray-800">选择第三方机器人类型</h3>
                 <button onClick={() => setShowExternalTypeModal(false)} className="text-gray-400 hover:text-gray-600">
                   <X size={20} />
                 </button>
              </div>
              <div className="p-8 grid grid-cols-2 gap-6">
                 <div 
                   onClick={() => handleExternalTypeSelect('tencent-cloud')}
                   className="border border-gray-200 rounded-xl p-6 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all flex flex-col items-center text-center bg-gray-50 hover:bg-white"
                 >
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                       <Cloud size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">腾讯云智能体开发平台</h4>
                    <p className="text-xs text-gray-500">腾讯云官方智能体平台，通过 API Key 授权使用。</p>
                 </div>

                 <div 
                   onClick={() => handleExternalTypeSelect('self-built')}
                   className="border border-gray-200 rounded-xl p-6 cursor-pointer hover:border-green-500 hover:shadow-md transition-all flex flex-col items-center text-center bg-gray-50 hover:bg-white"
                 >
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                       <Server size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">自建机器人</h4>
                    <p className="text-xs text-gray-500">接入本地或私有云搭建的机器人，通过 Webhook 对接。</p>
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* External Robot Edit Config Modal */}
      {editingRobot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-[90%] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
               <h3 className="font-bold text-gray-800">配置第三方机器人 - {editingRobot.name}</h3>
               <button onClick={() => setEditingRobot(null)} className="text-gray-400 hover:text-gray-600">
                 <X size={20} />
               </button>
            </div>
            
            <div className="p-8 space-y-6">
               <div className="bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded text-sm">
                 修改下方配置将直接影响线上服务，请谨慎操作。
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">配置名称</label>
                 <input 
                   type="text" 
                   defaultValue={editingRobot.name}
                   id="edit-robot-name"
                   className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                 />
               </div>
               
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">API Key / Token</label>
                  <input type="password" value="****************" disabled className="w-full border border-gray-300 bg-gray-50 rounded px-3 py-2 text-sm text-gray-500 cursor-not-allowed" />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Endpoint URL</label>
                  <input type="text" value="https://api.example.com/v1/webhook" disabled className="w-full border border-gray-300 bg-gray-50 rounded px-3 py-2 text-sm text-gray-500 cursor-not-allowed" />
               </div>
            </div>

            <div className="px-6 py-4 bg-gray-50 flex justify-center space-x-4">
              <button 
                onClick={() => {
                   const input = document.getElementById('edit-robot-name') as HTMLInputElement;
                   handleSaveExternalConfig(input.value);
                }}
                className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium text-sm shadow-sm"
              >
                保存修改
              </button>
              <button 
                onClick={() => setEditingRobot(null)}
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 font-medium text-sm"
              >
                取消
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;