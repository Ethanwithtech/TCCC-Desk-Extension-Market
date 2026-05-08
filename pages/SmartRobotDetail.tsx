import React, { useState, useEffect, useRef } from 'react';
import { Robot } from '../types';
import { ArrowLeft, Edit2, Check, Settings, Book, FileText, GitBranch, Zap, History, MessageCircle, RotateCcw, Bot, RefreshCw, ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { FaqKnowledgeBase } from './FaqKnowledgeBase';
import { DocKnowledgeBase } from './DocKnowledgeBase';

interface SmartRobotDetailProps {
  robot: Robot;
  allRobots?: Robot[]; // Passed for switcher
  onUpdateName: (name: string) => void;
  onNavigateRobot?: (id: string) => void; // Handler to switch
  onBack: () => void;
  activeTab?: string; 
  showSidebar?: boolean; 
}

export const SmartRobotDetail: React.FC<SmartRobotDetailProps> = ({ 
  robot, 
  allRobots = [],
  onUpdateName, 
  onNavigateRobot,
  onBack,
  activeTab: propActiveTab = 'basic',
  showSidebar = true
}) => {
  const { t } = useLanguage();
  const [internalTab, setInternalTab] = useState(propActiveTab);
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(robot.name);
  
  // Switcher state
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setInternalTab(propActiveTab);
  }, [propActiveTab]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
        setIsSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNameSave = () => {
    onUpdateName(tempName);
    setIsEditingName(false);
  };

  const tabs = [
    { id: 'basic', label: t('tab.basic'), icon: Settings },
    { id: 'faq', label: t('tab.faq'), icon: Book },
    { id: 'doc', label: t('tab.doc'), icon: FileText, pro: true },
    { id: 'task', label: t('tab.task'), icon: GitBranch, pro: true },
    { id: 'opt', label: t('tab.opt'), icon: Zap },
    { id: 'history', label: t('tab.history'), icon: History },
  ];

  const currentTabId = internalTab.replace('bot-', '') || 'basic';

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Header */}
      <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0 z-20">
        <div className="flex items-center">
          {showSidebar && (
            <button onClick={onBack} className="mr-4 p-1.5 hover:bg-gray-100 rounded-full text-gray-500">
              <ArrowLeft size={20} />
            </button>
          )}
          
          <div className="flex items-center">
             {/* Robot Name & Editor */}
             {isEditingName ? (
               <div className="flex items-center animate-in fade-in mr-2">
                 <input 
                   value={tempName}
                   onChange={(e) => setTempName(e.target.value)}
                   className="border border-blue-500 rounded px-2 py-1 text-lg font-bold text-gray-800 outline-none w-48"
                   autoFocus
                 />
                 <button onClick={handleNameSave} className="ml-2 p-1 bg-blue-100 text-blue-600 rounded hover:bg-blue-200">
                   <Check size={16} />
                 </button>
               </div>
             ) : (
               <div className="flex items-center group cursor-pointer mr-2" onClick={() => setIsEditingName(true)}>
                 <h1 className="text-xl font-bold text-gray-800">{robot.name}</h1>
                 <Edit2 size={14} className="ml-2 text-gray-400 opacity-0 group-hover:opacity-100" />
               </div>
             )}
             
             {/* Switcher */}
             {allRobots.length > 1 && (
                <div className="relative ml-2" ref={switcherRef}>
                  <button 
                    onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
                    className="p-1.5 bg-gray-50 hover:bg-gray-200 rounded text-gray-500 hover:text-blue-600 transition-colors border border-transparent hover:border-gray-300"
                    title={t('robot.switchRobot')}
                  >
                    <RefreshCw size={16} />
                  </button>

                  {isSwitcherOpen && (
                     <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                        <div className="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-500 border-b border-gray-100">{t('sidebar.switchRobot')}</div>
                        <div className="max-h-60 overflow-y-auto">
                           {allRobots.map(r => (
                              <button
                                key={r.id}
                                onClick={() => {
                                  onNavigateRobot?.(r.id);
                                  setIsSwitcherOpen(false);
                                }}
                                className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center justify-between group ${r.id === robot.id ? 'bg-blue-50/50 text-blue-600' : 'text-gray-700'}`}
                              >
                                 <span className="truncate">{r.name}</span>
                                 {r.id === robot.id && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
                              </button>
                           ))}
                        </div>
                     </div>
                  )}
                </div>
             )}
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <span className="text-xs text-gray-400">{t('robot.lastPublish')}: {robot.updatedAt}</span>
          <span className={`px-2 py-0.5 rounded text-xs ${robot.isEnabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
            {robot.isEnabled ? t('robot.enabled') : t('robot.disabled')}
          </span>
          <button className="px-5 py-1.5 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 shadow-sm">
            {t('robot.publish')}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Inner Sidebar */}
        {showSidebar && (
          <div className="w-48 bg-white border-r border-gray-200 flex flex-col py-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setInternalTab(tab.id)}
                className={`
                  flex items-center px-6 py-3 text-sm font-medium transition-colors relative
                  ${currentTabId === tab.id ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}
                `}
              >
                {currentTabId === tab.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600"></div>}
                <tab.icon size={16} className="mr-3" />
                {tab.label}
                {tab.pro && <span className="ml-auto text-[10px] bg-orange-100 text-orange-500 px-1 rounded">PRO</span>}
              </button>
            ))}
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 bg-gray-50 overflow-hidden flex">
            {currentTabId === 'basic' ? (
               <div className="flex flex-1 p-6 gap-6 overflow-hidden">
                   {/* Left Form */}
                   <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-y-auto">
                      <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold text-lg text-gray-800">{t('basic.prompt')}</h3>
                          <button className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700">{t('basic.save')}</button>
                        </div>
                        <div className="border border-blue-200 rounded-lg p-4 bg-blue-50/20 min-h-[300px]">
                          <textarea 
                            className="w-full h-full bg-transparent resize-none outline-none text-gray-700 font-mono text-sm leading-relaxed"
                            rows={15}
                            defaultValue={`## ${t('basic.prompt')}\n${robot.name}...\n\n## Core Traits\n- Friendly\n- Patient\n- Professional`}
                          />
                        </div>
                      </div>
                      
                      <hr className="border-gray-100 my-8" />
                      
                      <div className="mb-8">
                        <h3 className="font-bold text-lg text-gray-800 mb-4">{t('basic.welcome')}</h3>
                        <div className="text-sm text-gray-500">{t('basic.welcomeHint')}</div>
                      </div>
                   </div>

                   {/* Right Phone Preview */}
                   <div className="w-[340px] flex-shrink-0 flex justify-center pt-4">
                      <div className="w-full bg-white rounded-[2.5rem] shadow-xl border-[8px] border-white relative overflow-hidden h-[650px] ring-1 ring-gray-200">
                        <div className="absolute top-0 left-0 right-0 h-20 bg-gray-50 border-b border-gray-100 flex items-end pb-3 px-4 z-10">
                           <div className="flex items-center space-x-2">
                              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
                                <Bot size={18} />
                              </div>
                              <span className="font-medium text-sm text-gray-800">{robot.name}</span>
                           </div>
                           <RotateCcw size={14} className="ml-auto text-blue-500" />
                        </div>
                        <div className="bg-gray-50 h-full pt-24 px-3 pb-16 overflow-y-auto">
                           <div className="text-center text-xs text-gray-400 mb-4">12:00</div>
                           <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[90%] text-sm text-gray-700 leading-relaxed mb-4">
                              {t('robot.previewHello').replace('{name}', robot.name)}
                           </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-white p-3 border-t border-gray-100 flex items-center">
                           <div className="flex-1 bg-gray-100 rounded-full px-3 py-1.5 text-xs text-gray-400">{t('basic.inputPlaceholder')}</div>
                           <button className="ml-2 text-blue-600"><MessageCircle size={20} /></button>
                        </div>
                      </div>
                   </div>
               </div>
            ) : currentTabId === 'faq' ? (
               <div className="flex-1 overflow-y-auto">
                 <FaqKnowledgeBase />
               </div>
            ) : currentTabId === 'doc' ? (
               <div className="flex-1 overflow-y-auto">
                 <DocKnowledgeBase />
               </div>
            ) : (
               <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                  <div className="bg-white p-8 rounded-full mb-4 shadow-sm">
                     {React.createElement(tabs.find(tab => tab.id === currentTabId)?.icon || Settings, { size: 40, className: 'text-gray-300' })}
                  </div>
                  <h3 className="text-lg font-medium text-gray-600">{t('common.developing')}</h3>
                  <p className="text-sm mt-2">"{tabs.find(tab => tab.id === currentTabId)?.label}" {t('common.notOpen')}</p>
               </div>
            )}
        </div>
      </div>
    </div>
  );
};