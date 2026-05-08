import React, { useState } from 'react';
import { Smartphone, Layout, MessageCircle, Copy, Plus, X, Bot, Settings, Link, ChevronRight, ChevronLeft, ChevronDown, ChevronUp, Image as ImageIcon, HelpCircle, ExternalLink, Info } from 'lucide-react';
import { Robot, ChatSettingsProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface UserConfigPageProps {
  robots: Robot[];
  chatProfiles: ChatSettingsProfile[];
}

interface AppEntry {
  id: string;
  name: string;
  entryId: string;
  robotEnabled: boolean;
  robotType: 'internal' | 'external';
  robotId: string;
  language: string;
}

export const UserConfigPage: React.FC<UserConfigPageProps> = ({ robots, chatProfiles }) => {
  const { t } = useLanguage();
  // Navigation State
  const [activeTab, setActiveTab] = useState<'web' | 'app'>('web');
  const [viewMode, setViewMode] = useState<'list' | 'edit'>('list');

  // Mock Data for Web Terminals
  const [terminals, setTerminals] = useState([
    { id: 't1', name: '1网站渠道(Dev)', appId: '0d00bf8cb8e43aa9ea6d76b7a3a5c00e', lang: '简体中文 (默认兜底)、English', update: '2025/12/25 09:07:25', boundRobotId: null, boundSettingId: null },
    { id: 't2', name: '智能客服', appId: '17aa2c5836b84b39716eb6b9b6349e86', lang: '简体中文 (默认兜底)、日本語...', update: '2025/12/25 09:07:25', boundRobotId: null, boundSettingId: null },
    { id: 't3', name: 'dra-test2', appId: '19c6c840fb9056d8fbf035d608c3fd37', lang: '简体中文 (默认兜底)', update: '2025/12/25 09:07:25', boundRobotId: null, boundSettingId: null },
  ]);

  // Mock Data for App Entries (Screenshot 1)
  const [appEntries, setAppEntries] = useState<AppEntry[]>([
    { 
      id: 'ae-1', 
      name: '默认咨询入口', 
      entryId: '@customer_service_account', 
      robotEnabled: true, 
      robotType: 'internal', 
      robotId: 'int-default',
      language: t('userConfig.defaultLangLabel') 
    }
  ]);

  // Editing State
  const [editingEntry, setEditingEntry] = useState<AppEntry | null>(null);
  const [tempEntryName, setTempEntryName] = useState('');
  const [tempEntryId, setTempEntryId] = useState('');
  const [tempRobotEnabled, setTempRobotEnabled] = useState(true);
  const [tempRobotType, setTempRobotType] = useState<'internal' | 'external'>('internal');
  const [tempRobotId, setTempRobotId] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // --- Handlers ---

  const handleSidebarClick = (tab: 'web' | 'app') => {
    setActiveTab(tab);
    setViewMode('list'); // Reset to list view when switching tabs
  };

  const handleEditAppEntry = (entry?: AppEntry) => {
    if (entry) {
      setEditingEntry(entry);
      setTempEntryName(entry.name);
      setTempEntryId(entry.entryId);
      setTempRobotEnabled(entry.robotEnabled);
      setTempRobotType(entry.robotType);
      setTempRobotId(entry.robotId);
    } else {
      // Create new
      setEditingEntry(null);
      setTempEntryName('');
      setTempEntryId('');
      setTempRobotEnabled(true);
      setTempRobotType('internal');
      setTempRobotId(robots[0]?.id || '');
    }
    setViewMode('edit');
  };

  const handleSaveAppEntry = () => {
    if (!tempEntryName) {
      alert(t('userConfig.enterName'));
      return;
    }

    const newEntry: AppEntry = {
      id: editingEntry ? editingEntry.id : `ae-${Date.now()}`,
      name: tempEntryName,
      entryId: tempEntryId || `entry_${Date.now()}`,
      robotEnabled: tempRobotEnabled,
      robotType: tempRobotType,
      robotId: tempRobotId,
      language: t('userConfig.defaultLangLabel')
    };

    if (editingEntry) {
      setAppEntries(prev => prev.map(e => e.id === editingEntry.id ? newEntry : e));
    } else {
      setAppEntries(prev => [...prev, newEntry]);
    }
    setViewMode('list');
  };

  const handleDeleteAppEntry = (id: string) => {
    if (window.confirm(t('userConfig.confirmDeleteEntry'))) {
      setAppEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  // --- Render Functions ---

  const renderWebListView = () => (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm min-h-[500px]">
      <div className="p-6 border-b border-gray-100 flex items-center space-x-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700 flex items-center shadow-sm">
          {t('userConfig.add')}
        </button>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50 text-gray-500 text-xs uppercase">
            <th className="px-6 py-4 font-medium">{t('userConfig.webName')}</th>
            <th className="px-6 py-4 font-medium">webAppId</th>
            <th className="px-6 py-4 font-medium">{t('userConfig.language')}</th>
            <th className="px-6 py-4 font-medium">{t('userConfig.updateTime')}</th>
            <th className="px-6 py-4 font-medium text-right w-[200px]">{t('userConfig.actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 text-sm">
          {terminals.map(terminal => (
            <tr key={terminal.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-gray-800 font-medium">
                 {terminal.name}
              </td>
              <td className="px-6 py-4 text-gray-500 font-mono flex items-center group max-w-[200px]">
                <span className="truncate">{terminal.appId}</span>
                <Copy size={12} className="ml-2 text-gray-300 opacity-0 group-hover:opacity-100 cursor-pointer hover:text-blue-600 flex-shrink-0" />
              </td>
              <td className="px-6 py-4 text-gray-500 max-w-[200px] truncate" title={terminal.lang}>
                {terminal.lang}
              </td>
              <td className="px-6 py-4 text-gray-500 whitespace-nowrap">{terminal.update}</td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end space-x-3 text-xs">
                   <button className="text-blue-600 hover:underline">{t('userConfig.config')}</button>
                   <button className="text-red-500 hover:underline">{t('userConfig.delete')}</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderAppListView = () => (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-8 min-h-[600px]">
       {/* App Info Header */}
       <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-2">{t('userConfig.app')}</h2>
          <div className="flex items-center text-sm text-gray-500 space-x-4 mb-4">
             <span>{t('userConfig.appDesc')}</span>
             <a href="#" className="text-blue-600 hover:underline flex items-center">
               {t('userConfig.viewGuide')} <ExternalLink size={12} className="ml-1" />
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
            {t('userConfig.addEntry')}
          </button>
       </div>

       {/* Entries List */}
       <div className="border-t border-gray-100">
          <div className="grid grid-cols-12 py-3 text-xs text-gray-400 font-medium border-b border-gray-100">
             <div className="col-span-3 pl-4">{t('userConfig.entryName')}</div>
             <div className="col-span-3">{t('userConfig.entryId')}</div>
             <div className="col-span-2">{t('userConfig.robotReception')}</div>
             <div className="col-span-2">{t('userConfig.language')}</div>
             <div className="col-span-2 text-right pr-4">{t('userConfig.actions')}</div>
          </div>
          
          <div className="divide-y divide-gray-50">
             {appEntries.map(entry => (
               <div key={entry.id} className="grid grid-cols-12 py-4 text-sm text-gray-700 items-center hover:bg-gray-50 transition-colors">
                  <div className="col-span-3 pl-4 flex items-center">
                     <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600">
                        <ImageIcon size={16} />
                     </div>
                     <span className="font-medium">{entry.name}</span>
                  </div>
                  <div className="col-span-3 flex items-center text-gray-500 font-mono text-xs">
                     {entry.entryId}
                     <Copy size={12} className="ml-2 cursor-pointer hover:text-blue-600" />
                  </div>
                  <div className="col-span-2 flex items-center">
                     {entry.robotEnabled ? (
                        <>
                           <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                           <span className="text-green-600">{t('userConfig.enabled')}</span>
                        </>
                     ) : (
                        <>
                           <span className="w-2 h-2 rounded-full bg-gray-300 mr-2"></span>
                           <span className="text-gray-400">{t('userConfig.disabled')}</span>
                        </>
                     )}
                  </div>
                  <div className="col-span-2 text-gray-500 text-xs">
                     {entry.language}
                  </div>
                  <div className="col-span-2 text-right pr-4 space-x-3">
                     <button onClick={() => handleEditAppEntry(entry)} className="text-blue-600 hover:underline">{t('userConfig.edit')}</button>
                     <button onClick={() => handleDeleteAppEntry(entry.id)} className="text-blue-600 hover:underline">{t('userConfig.delete')}</button>
                  </div>
               </div>
             ))}
          </div>
       </div>
    </div>
  );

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
          <h2 className="text-lg font-bold text-gray-800">{editingEntry ? t('userConfig.editEntry') : t('userConfig.addEntryTitle')}</h2>
       </div>

       <div className="p-8 max-w-4xl">
          {/* Language Section */}
          <div className="mb-8">
             <div className="flex items-center justify-between mb-4 cursor-pointer">
                <h3 className="text-base font-bold text-gray-800">{t('userConfig.langSection')}</h3>
                <ChevronUp size={16} className="text-gray-400" />
             </div>
             
             <div className="space-y-6 pl-2">
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      {t('userConfig.defaultLang')} <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6">
                      <div className="bg-gray-100 border border-gray-200 text-gray-500 px-3 py-2 rounded text-sm w-full">
                         {t('chat.simpleChinese')}
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      {t('userConfig.multiLang')} <Info size={14} className="ml-1 text-gray-400"/>
                      <span className="ml-1 text-orange-500">PRO</span>
                   </div>
                   <div className="col-span-6 flex items-center">
                      <div className="w-11 h-6 bg-gray-200 rounded-full p-1 cursor-pointer mr-3">
                         <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
                      </div>
                      <span className="text-xs text-gray-400">{t('userConfig.multiLangHint')} <a className="text-blue-600 hover:underline">{t('userConfig.viewDocLink')}</a> {t('userConfig.upgradeNow')}</span>
                   </div>
                </div>
             </div>
          </div>

          <hr className="border-gray-100 my-8" />

          {/* Basic Info Section */}
          <div className="mb-8">
             <div className="flex items-center justify-between mb-6 cursor-pointer">
                <h3 className="text-base font-bold text-gray-800">{t('userConfig.basicInfo')}</h3>
                <ChevronUp size={16} className="text-gray-400" />
             </div>

             <div className="space-y-6 pl-2">
                {/* Avatar */}
                <div className="grid grid-cols-12 gap-8 items-start">
                   <div className="col-span-2 text-sm text-gray-600 pt-2 flex items-center">
                      {t('userConfig.entryAvatar')} <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6 flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-4">
                         <ImageIcon size={20} />
                      </div>
                      <button className="text-blue-600 text-sm hover:underline">{t('userConfig.modify')}</button>
                   </div>
                </div>

                {/* Name */}
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600">
                      {t('userConfig.entryNameLabel')} <span className="text-red-500">*</span>
                   </div>
                   <div className="col-span-6">
                      <input 
                        type="text" 
                        value={tempEntryName}
                        onChange={(e) => setTempEntryName(e.target.value)}
                        placeholder={t('userConfig.enterName')} 
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                      />
                   </div>
                </div>

                {/* ID */}
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      {t('userConfig.entryIdLabel')} <Info size={14} className="ml-1 text-gray-400"/>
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

                {/* Robot Reception */}
                <div className="grid grid-cols-12 gap-8 items-center">
                   <div className="col-span-2 text-sm text-gray-600 flex items-center">
                      {t('userConfig.robotReceptionLabel')} <Info size={14} className="ml-1 text-gray-400"/>
                   </div>
                   <div className="col-span-6">
                      <div 
                        className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors ${tempRobotEnabled ? 'bg-blue-600' : 'bg-gray-300'}`}
                        onClick={() => setTempRobotEnabled(!tempRobotEnabled)}
                      >
                         <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${tempRobotEnabled ? 'translate-x-5' : ''}`}></div>
                      </div>
                   </div>
                </div>

                {/* Robot Configuration (Conditional) */}
                {tempRobotEnabled && (
                   <div className="grid grid-cols-12 gap-8 items-start bg-gray-50 p-6 rounded-lg ml-0 col-span-12 mr-24">
                      <div className="col-span-2 text-sm text-gray-600 pt-2">
                         {t('userConfig.robotType')}
                      </div>
                      <div className="col-span-10 space-y-4">
                         <div className="flex space-x-6">
                            <label 
                               className={`
                                 flex items-center px-4 py-3 border rounded-lg cursor-pointer transition-all bg-white
                                 ${tempRobotType === 'internal' ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 hover:border-blue-300'}
                               `}
                               onClick={() => setTempRobotType('internal')}
                            >
                               <input type="radio" checked={tempRobotType === 'internal'} readOnly className="hidden" />
                               <div className={`w-4 h-4 rounded-full border mr-3 flex items-center justify-center ${tempRobotType === 'internal' ? 'border-blue-600' : 'border-gray-300'}`}>
                                  {tempRobotType === 'internal' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                               </div>
                               <div>
                                  <div className="text-sm font-medium text-gray-800 flex items-center">
                                     {t('userConfig.internalBot')} 
                                     <span className="ml-2 bg-green-100 text-green-600 text-[10px] px-1.5 rounded">{t('userConfig.recommended')}</span>
                                  </div>
                                  <div className="text-xs text-gray-400 mt-0.5">{t('userConfig.zeroDev')}</div>
                               </div>
                            </label>

                            <label 
                               className={`
                                 flex items-center px-4 py-3 border rounded-lg cursor-pointer transition-all bg-white
                                 ${tempRobotType === 'external' ? 'border-blue-500 ring-1 ring-blue-500' : 'border-gray-200 hover:border-blue-300'}
                               `}
                               onClick={() => setTempRobotType('external')}
                            >
                               <input type="radio" checked={tempRobotType === 'external'} readOnly className="hidden" />
                               <div className={`w-4 h-4 rounded-full border mr-3 flex items-center justify-center ${tempRobotType === 'external' ? 'border-blue-600' : 'border-gray-300'}`}>
                                  {tempRobotType === 'external' && <div className="w-2 h-2 bg-blue-600 rounded-full"></div>}
                               </div>
                               <div>
                                  <div className="text-sm font-medium text-gray-800 flex items-center">
                                     {t('userConfig.externalBot')}
                                     <span className="ml-2 bg-orange-100 text-orange-500 text-[10px] px-1.5 rounded">PRO</span>
                                  </div>
                                  <div className="text-xs text-gray-400 mt-0.5">{t('userConfig.deepCustom')}</div>
                               </div>
                            </label>
                         </div>

                         {/* Robot Select */}
                         <div className="flex items-center space-x-4 pt-2">
                            <span className="text-sm text-gray-600">{t('userConfig.smartBot')}</span>
                            <div className="relative w-64">
                               <select 
                                 className="w-full border border-gray-300 rounded px-3 py-2 text-sm appearance-none bg-white focus:outline-none focus:border-blue-500"
                                 value={tempRobotId}
                                 onChange={(e) => setTempRobotId(e.target.value)}
                               >
                                  {robots.filter(r => r.type === tempRobotType).map(r => (
                                     <option key={r.id} value={r.id}>{r.name}</option>
                                  ))}
                                  {robots.filter(r => r.type === tempRobotType).length === 0 && <option value="">{t('userConfig.noAvailableBot')}</option>}
                               </select>
                               <ChevronDown size={14} className="absolute right-3 top-3 text-gray-400 pointer-events-none" />
                            </div>
                            <span className="text-xs text-gray-400">
                               {t('userConfig.goToPrefix')} <a href="#" className="text-blue-600 hover:underline">{t('userConfig.goToRobot')}</a> {t('userConfig.configRobotHint')} <a href="#" className="text-blue-600 hover:underline">{t('userConfig.viewDocLink')}</a>
                            </span>
                         </div>
                      </div>
                   </div>
                )}
             </div>
          </div>
          
          <hr className="border-gray-100 my-8" />

          {/* Advanced Settings */}
          <div>
             <div 
               className="flex items-center justify-between mb-6 cursor-pointer"
               onClick={() => setShowAdvanced(!showAdvanced)}
             >
                <h3 className="text-base font-bold text-gray-800">{t('userConfig.advancedSettings')}</h3>
                {showAdvanced ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
             </div>
             {showAdvanced && (
                <div className="pl-2 text-sm text-gray-400">
                   {t('userConfig.noAdvanced')}
                </div>
             )}
          </div>

          <div className="mt-12 flex justify-start">
             <button 
               onClick={handleSaveAppEntry}
               className="px-8 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium shadow-sm transition-colors"
             >
               {t('userConfig.saveConfig')}
             </button>
          </div>
       </div>
    </div>
  );

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar specific to this page */}
      <div className="w-56 bg-white border-r border-gray-200 pt-6 flex-shrink-0">
         <div className="px-5 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('userConfig.ownTerminal')}</div>
         <div className="px-3">
           <div 
             onClick={() => handleSidebarClick('web')}
             className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer mb-1 transition-colors ${activeTab === 'web' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
           >
             <Layout size={18} className="mr-3" />
             {t('userConfig.webH5')}
           </div>
           <div 
             onClick={() => handleSidebarClick('app')}
             className={`flex items-center px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer transition-colors ${activeTab === 'app' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
           >
             <Smartphone size={18} className="mr-3" />
             {t('userConfig.appSDK')}
           </div>
         </div>

         <div className="px-5 mt-8 mb-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">{t('userConfig.wechatEco')}</div>
         <div className="px-3 space-y-1">
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> {t('userConfig.miniProgram')}</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> {t('userConfig.officialAccount')}</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
           <div className="flex items-center justify-between px-3 py-2.5 text-gray-600 hover:bg-gray-50 rounded-md text-sm cursor-pointer">
             <div className="flex items-center"><MessageCircle size={18} className="mr-3" /> {t('userConfig.wechatCS')}</div>
             <span className="text-gray-400 text-xs">3</span>
           </div>
         </div>
      </div>

      {/* Main Table Content */}
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('userConfig.title')}</h1>

        {activeTab === 'web' && renderWebListView()}
        {activeTab === 'app' && viewMode === 'list' && renderAppListView()}
        {activeTab === 'app' && viewMode === 'edit' && renderAppEntryEditor()}
      </div>
    </div>
  );
};