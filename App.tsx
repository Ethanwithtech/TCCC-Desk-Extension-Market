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
import { DeskClawDetail } from './pages/DeskClawDetail';
import { Robot, AppState, ChatSettingsProfile } from './types';
import { X, Cloud, Server } from 'lucide-react';
import { useLanguage } from './i18n/LanguageContext';

// Mock empty pages for navigation demonstration
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-8 text-center text-gray-500 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
    <h2 className="text-3xl font-bold mb-4 text-gray-300">{title}</h2>
    <p>Page Content Placeholder</p>
  </div>
);

const App = () => {
  const { t } = useLanguage();

  // Initial State: One Default Internal Robot
  const [appState, setAppState] = useState<AppState>({
    robots: [
      { 
        id: 'int-default', 
        name: t('popover.deskSmartBot'),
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
    { id: 'cs-1', name: t('app.defaultProfileName'), updatedAt: '2025-01-07 10:00:00' }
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
    const newRobot: Robot = {
      id: `ext-${Date.now()}`,
      name: name,
      description: description,
      type: 'external',
      extensionId: extensionId,
      provider: extensionId === 'tencent-cloud' ? t('app.tencentCloud') : t('app.selfBuilt'),
      isEnabled: false,
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
      publishedAt: '-'
    };
    setAppState(prev => ({
       ...prev, 
       robots: [newRobot, ...prev.robots]
    }));
    setIsSidebarCollapsed(false);
  };

  const handleCreateRobot = (type: 'internal' | 'external') => {
    setIsSidebarCollapsed(false);
    
    if (type === 'internal') {
      const newRobot: Robot = {
        id: `int-${Date.now()}`,
        name: t('robot.deskRobot'),
        type: 'internal',
        isEnabled: false,
        updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19),
        publishedAt: '-',
        hasUnpublishedChanges: true
      };
      setAppState(prev => ({ ...prev, robots: [newRobot, ...prev.robots] }));
      setCurrentPath(`/robots/detail/${newRobot.id}`);
    } else {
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

    if (robotToDelete.type === 'internal') {
      const internalCount = appState.robots.filter(r => r.type === 'internal').length;
      if (internalCount <= 1) {
        alert(t('modal.atLeastOneInternal'));
        return;
      }
    }

    if (!window.confirm(t('modal.confirmDeleteRobot').replace('{name}', robotToDelete.name))) return;

    const newRobots = appState.robots.filter(r => r.id !== id);
    
    if (newRobots.length === 1) {
       const remainingRobot = newRobots[0];
       setAppState(prev => ({ 
          ...prev, 
          robots: newRobots,
          activeRobotId: remainingRobot.id
       }));
       setCurrentPath(`/robots/detail/${remainingRobot.id}/basic`);
    } else {
       setAppState(prev => ({ 
          ...prev, 
          robots: newRobots,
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
          name: `${target.name} (${t('robot.copy')})`,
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

  const handleCreateChatProfile = () => {
    const newId = `cs-${Date.now()}`;
    const newProfile: ChatSettingsProfile = {
      id: newId,
      name: t('robot.newChatProfile'),
      updatedAt: new Date().toISOString().replace('T', ' ').substring(0, 19)
    };
    setChatProfiles(prev => [newProfile, ...prev]);
    return newId;
  };

  const handleUpdateChatProfileName = (id: string, name: string) => {
    setChatProfiles(prev => prev.map(p => p.id === id ? { ...p, name } : p));
  };

  const handleDeleteChatProfile = (id: string) => {
    if (chatProfiles.length <= 1) {
      alert(t('modal.atLeastOneProfile'));
      return;
    }
    
    if(!window.confirm(t('modal.confirmDeleteProfile'))) return;

    setChatProfiles(prev => prev.filter(p => p.id !== id));
  };

  const isSingleRobotMode = appState.robots.length === 1;
  const effectiveSidebarCollapsed = isSidebarCollapsed; 
  const mainContentMargin = effectiveSidebarCollapsed ? 'ml-16' : 'ml-64';

  const renderContent = () => {
    if (currentPath === '/extensions/detail/deskclaw') {
      return <DeskClawDetail onBack={() => setCurrentPath('/extensions')} />;
    }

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
                  showSidebar={!isSingleRobotMode}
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
                 onNavigateDetail={(id) => setCurrentPath(`/extensions/detail/${id}`)}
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
        return <PlaceholderPage title={t('placeholder.workbench')} />;
      case '/team/members':
        return <PlaceholderPage title={t('placeholder.teamMembers')} />;
      case '/settings/dev':
        return <PlaceholderPage title={t('placeholder.devSettings')} />;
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
                 <h3 className="font-bold text-gray-800">{t('modal.selectExternalType')}</h3>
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
                    <h4 className="font-bold text-gray-800 mb-2">{t('modal.tencentCloud')}</h4>
                    <p className="text-xs text-gray-500">{t('modal.tencentCloudDesc')}</p>
                 </div>

                 <div 
                   onClick={() => handleExternalTypeSelect('self-built')}
                   className="border border-gray-200 rounded-xl p-6 cursor-pointer hover:border-green-500 hover:shadow-md transition-all flex flex-col items-center text-center bg-gray-50 hover:bg-white"
                 >
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                       <Server size={24} />
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">{t('modal.selfBuilt')}</h4>
                    <p className="text-xs text-gray-500">{t('modal.selfBuiltDesc')}</p>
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
               <h3 className="font-bold text-gray-800">{t('modal.editExternal')} - {editingRobot.name}</h3>
               <button onClick={() => setEditingRobot(null)} className="text-gray-400 hover:text-gray-600">
                 <X size={20} />
               </button>
            </div>
            
            <div className="p-8 space-y-6">
               <div className="bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2 rounded text-sm">
                 {t('modal.editWarning')}
               </div>
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">{t('modal.configName')}</label>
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
                {t('modal.saveChanges')}
              </button>
              <button 
                onClick={() => setEditingRobot(null)}
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 font-medium text-sm"
              >
                {t('modal.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
