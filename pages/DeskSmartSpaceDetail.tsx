import React, { useState } from 'react';
import { Robot } from '../types';
import { Info, Bot, Server, PlusCircle, Check, Settings as SettingsIcon, ExternalLink, ChevronRight, ChevronLeft, ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface DeskSmartSpaceDetailProps {
  appState: {
    isRobotEnabled: boolean;
    selectedRobotType: 'internal' | 'external';
    selectedRobotId: string;
    externalRobots: Robot[];
  };
  setAppState: any;
  onNavigateToExtensions: () => void;
  onBack: () => void;
}

export const DeskSmartSpaceDetail: React.FC<DeskSmartSpaceDetailProps> = ({
  appState,
  setAppState,
  onNavigateToExtensions,
  onBack
}) => {
  const { t } = useLanguage();

  const INTERNAL_ROBOTS: Robot[] = [
    { id: 'int-1', name: t('popover.preSalesBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
    { id: 'int-2', name: t('popover.afterSalesBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
    { id: 'int-3', name: t('popover.nightShiftBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
  ];
  const { isRobotEnabled, selectedRobotType, selectedRobotId, externalRobots } = appState;
  
  // Local state for external robot selection drill-down
  const [viewLevel, setViewLevel] = useState<'providers' | 'instances'>('providers');
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);

  const handleToggleEnabled = (enabled: boolean) => {
    setAppState((prev: any) => ({ ...prev, isRobotEnabled: enabled }));
  };

  const handleSelectType = (type: 'internal' | 'external') => {
    setAppState((prev: any) => ({ ...prev, selectedRobotType: type }));
    // Reset internal to first if switching back
    if (type === 'internal' && !selectedRobotId.startsWith('int-')) {
       setAppState((prev: any) => ({ ...prev, selectedRobotId: 'int-1' }));
    }
  };

  const handleSelectRobot = (id: string) => {
    setAppState((prev: any) => ({ ...prev, selectedRobotId: id }));
  };

  // Group external robots logic
  const providerGroups = externalRobots.reduce((acc, robot) => {
    const key = robot.extensionId || 'unknown';
    if (!acc[key]) {
      acc[key] = {
        name: robot.provider || t('popover.unknown'),
        robots: []
      };
    }
    acc[key].robots.push(robot);
    return acc;
  }, {} as Record<string, { name: string, robots: Robot[] }>);

  const renderRobotSelection = () => {
    return (
      <div className={`
          border-t border-gray-100 transition-all duration-300 overflow-hidden
          ${isRobotEnabled ? 'max-h-[800px] opacity-100 p-6' : 'max-h-0 opacity-0 p-0'}
      `}>
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
          <Bot size={20} className="mr-2 text-blue-600" />
          {t('smartSpace.robotSelection')}
        </h2>
        
        <div className="flex space-x-6 border-b border-gray-100 mb-6">
           <button
              onClick={() => handleSelectType('internal')}
              className={`pb-3 font-medium text-sm transition-colors ${selectedRobotType === 'internal' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t('smartSpace.internalBot')}
            </button>
            <button
              onClick={() => handleSelectType('external')}
              className={`pb-3 font-medium text-sm transition-colors ${selectedRobotType === 'external' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t('smartSpace.externalBot')}
            </button>
        </div>

        <div className="min-h-[200px]">
           {selectedRobotType === 'internal' ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
               {INTERNAL_ROBOTS.map(robot => (
                 <div
                   key={robot.id}
                   onClick={() => handleSelectRobot(robot.id)}
                   className={`
                     p-4 rounded-lg border cursor-pointer flex items-center justify-between transition-all
                     ${selectedRobotId === robot.id ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white border-gray-200 hover:border-blue-200 hover:bg-gray-50'}
                   `}
                 >
                   <div className="flex items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${selectedRobotId === robot.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                        <Bot size={18} />
                      </div>
                      <span className={`text-sm font-medium ${selectedRobotId === robot.id ? 'text-blue-700' : 'text-gray-700'}`}>{robot.name}</span>
                   </div>
                   {selectedRobotId === robot.id && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center"><Check size={12} className="text-white"/></div>}
                 </div>
               ))}
             </div>
           ) : (
             <div>
                {/* External Selection */}
                {externalRobots.length === 0 ? (
                   <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                      <p className="text-gray-500 text-sm mb-4">{t('smartSpace.noExternal')}</p>
                      <button 
                        onClick={onNavigateToExtensions}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 inline-flex items-center"
                      >
                        <PlusCircle size={16} className="mr-2" />
                        {t('smartSpace.goToExtConfig')}
                      </button>
                   </div>
                ) : (
                   <div className="grid grid-cols-1 gap-4">
                      {/* View 1: Providers */}
                      {viewLevel === 'providers' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {Object.entries(providerGroups).map(([extId, group]: [string, { name: string, robots: Robot[] }]) => (
                            <div
                              key={extId}
                              onClick={() => {
                                setSelectedProviderId(extId);
                                setViewLevel('instances');
                              }}
                              className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:shadow-sm cursor-pointer bg-white transition-all group"
                            >
                               <div className="flex items-center justify-between">
                                  <div className="flex items-center">
                                    <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mr-4">
                                       <Server size={20} />
                                    </div>
                                    <div>
                                       <h3 className="font-bold text-gray-800">{group.name}</h3>
                                       <p className="text-xs text-gray-500 mt-1">{t('smartSpace.containsPrefix')} {group.robots.length} {t('smartSpace.instances')}</p>
                                    </div>
                                  </div>
                                  <ChevronRight size={18} className="text-gray-300 group-hover:text-blue-500" />
                               </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* View 2: Instances */}
                      {viewLevel === 'instances' && selectedProviderId && (
                         <div>
                            <button 
                              onClick={() => {
                                setViewLevel('providers');
                                setSelectedProviderId(null);
                              }}
                              className="mb-4 text-sm text-gray-500 hover:text-blue-600 flex items-center"
                            >
                               <ChevronLeft size={16} className="mr-1" /> {t('smartSpace.backToPrevious')}
                            </button>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
                               {providerGroups[selectedProviderId].robots.map(robot => (
                                 <div
                                   key={robot.id}
                                   onClick={() => handleSelectRobot(robot.id)}
                                   className={`
                                     p-4 rounded-lg border cursor-pointer flex items-center justify-between transition-all
                                     ${selectedRobotId === robot.id ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white border-gray-200 hover:border-blue-200 hover:bg-gray-50'}
                                   `}
                                 >
                                    <div className="flex items-center">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${selectedRobotId === robot.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                        <Bot size={18} />
                                      </div>
                                      <span className={`text-sm font-medium ${selectedRobotId === robot.id ? 'text-blue-700' : 'text-gray-700'}`}>{robot.name}</span>
                                   </div>
                                   {selectedRobotId === robot.id && <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center"><Check size={12} className="text-white"/></div>}
                                 </div>
                               ))}
                            </div>
                         </div>
                      )}
                   </div>
                )}
             </div>
           )}
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
       {/* Header with Back */}
       <div className="flex items-center mb-6">
          <button onClick={onBack} className="mr-4 p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-600">
             <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">{t('smartSpaceDetail.title')}</h1>
       </div>

       {/* 1. Robot Configuration Card */}
       <div className="bg-white rounded-lg border border-gray-200 mb-6 overflow-hidden">
          {/* Status Header */}
          <div className="p-6 flex justify-between items-center bg-white z-10 relative">
             <div>
                <h2 className="text-lg font-bold text-gray-800 mb-1 flex items-center">
                   <SettingsIcon size={20} className="mr-2 text-blue-600" />
                   {t('smartSpace.receptionStatus')}
                </h2>
                <p className="text-sm text-gray-500">{t('smartSpace.receptionDesc')}</p>
             </div>
             
             {/* Big Toggle Switch */}
             <div className="bg-gray-100 p-1 rounded-lg flex">
                <button
                  onClick={() => handleToggleEnabled(true)}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all shadow-sm ${isRobotEnabled ? 'bg-white text-green-600 shadow' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {t('smartSpace.enable')}
                </button>
                <button
                  onClick={() => handleToggleEnabled(false)}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all shadow-sm ${!isRobotEnabled ? 'bg-white text-red-500 shadow' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {t('smartSpace.disable')}
                </button>
             </div>
          </div>
          
          {/* Collapsible Robot Selection */}
          {renderRobotSelection()}
       </div>

       {/* 3. Chat Settings (Merged from ChatSettingsPage) - Always Visible */}
       <div className="bg-white rounded-lg border border-gray-200 p-8 space-y-10">
           
           <div className="flex items-center mb-2 pb-4 border-b border-gray-100">
             <Info size={18} className="text-blue-600 mr-2" />
             <h2 className="font-bold text-lg text-gray-800">{t('smartSpace.chatSettings')}</h2>
           </div>

           {/* Welcome */}
           <div className="grid grid-cols-12 gap-8">
             <div className="col-span-3 pt-2">
               <span className="text-gray-600 text-sm font-medium">{t('smartSpace.welcomeMsg')}</span>
             </div>
             <div className="col-span-9 space-y-4">
                <div className="flex items-center">
                   <ToggleSwitch checked={true} />
                </div>
                
                <div className="flex items-center space-x-6 text-sm">
                   <label className="flex items-center cursor-pointer">
                     <div className="w-4 h-4 rounded-full border-2 border-blue-600 mr-2 flex items-center justify-center">
                       <div className="w-2 h-2 bg-blue-600 rounded-full" />
                     </div>
                     {t('smartSpace.plainText')}
                   </label>
                   <label className="flex items-center cursor-pointer text-gray-500">
                     <div className="w-4 h-4 rounded-full border border-gray-300 mr-2" />
                     {t('smartSpace.richText')}
                   </label>
                </div>

                <textarea 
                  className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-gray-50 focus:bg-white focus:border-blue-500 outline-none h-24 resize-none"
                  defaultValue={t('smartSpace.welcomeDefaultText')}
                />
             </div>
           </div>

           {/* Queuing */}
           <div className="grid grid-cols-12 gap-8">
             <div className="col-span-3 pt-2">
               <span className="text-gray-600 text-sm font-medium">{t('smartSpace.agentConnecting')}</span>
               <p className="text-xs text-gray-400 mt-1">{t('smartSpace.agentConnectingDesc')}</p>
             </div>
             <div className="col-span-9 space-y-4">
                <div className="flex items-center">
                   <ToggleSwitch checked={true} />
                </div>
                <div className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-gray-50">
                  {t('smartSpace.waitingText')}
                </div>
             </div>
           </div>

           {/* Transfer Success */}
           <div className="grid grid-cols-12 gap-8">
             <div className="col-span-3 pt-2">
               <span className="text-gray-600 text-sm font-medium">{t('smartSpace.transferSuccess')}</span>
               <p className="text-xs text-gray-400 mt-1">{t('smartSpace.transferSuccessDesc')}</p>
             </div>
             <div className="col-span-9 space-y-4">
                <div className="flex items-center">
                   <ToggleSwitch checked={true} />
                </div>
                <div className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-gray-50">
                  接入成功，${'{StaffNickName}'}为您服务
                </div>
                <p className="text-xs text-gray-400">您可以在此插入参数${'{StaffNickName}'}，该参数表示当前接待的客服昵称</p>
             </div>
           </div>

           {/* Transfer Fail */}
            <div className="grid grid-cols-12 gap-8">
             <div className="col-span-3 pt-2">
               <span className="text-gray-600 text-sm font-medium">{t('smartSpace.transferFail')}</span>
               <p className="text-xs text-gray-400 mt-1">{t('smartSpace.transferFailDesc')}</p>
             </div>
             <div className="col-span-9 space-y-4">
                <div className="flex items-center">
                   <ToggleSwitch checked={true} />
                </div>
                <div className="w-full border border-gray-200 rounded-lg p-4 text-sm text-gray-700 bg-gray-50">
                  {t('smartSpace.transferFailText')}
                </div>
             </div>
           </div>
           
           <div className="pt-6 flex justify-end">
              <button className="bg-blue-600 text-white px-8 py-2.5 rounded-full hover:bg-blue-700 font-medium shadow-sm transition-colors">
                 {t('smartSpace.saveAll')}
              </button>
           </div>
       </div>
    </div>
  );
};

const ToggleSwitch = ({checked}: {checked: boolean}) => (
  <div className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}>
    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${checked ? 'translate-x-5' : ''}`}></div>
  </div>
);