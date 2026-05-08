import React, { useState, useEffect, useRef } from 'react';
import { Globe, Info, MessageSquare, User, Clock, CheckSquare, Smile, ChevronDown, Plus, Minus, Star, ArrowLeft, Edit2, MessageCircle, RefreshCw } from 'lucide-react';
import { ChatSettingsProfile } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ChatSettingsPageProps {
  profiles?: ChatSettingsProfile[];
  onCreate?: () => string; // Return ID
  onUpdateName?: (id: string, name: string) => void;
  onDelete?: (id: string) => void;
}

export const ChatSettingsPage: React.FC<ChatSettingsPageProps> = ({ 
  profiles = [], 
  onCreate, 
  onUpdateName,
  onDelete
}) => {
  const { t } = useLanguage();
  const [viewMode, setViewMode] = useState<'list' | 'edit'>('list');
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  
  // Switcher state
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const switcherRef = useRef<HTMLDivElement>(null);

  // Edit mode state
  const [activeLang, setActiveLang] = useState('zh-CN');
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState('');

  // Close switcher on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(event.target as Node)) {
        setIsSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Effect to handle initial single profile state or dropping to single profile
  useEffect(() => {
    if (profiles.length === 1) {
      setViewMode('edit');
      setSelectedProfileId(profiles[0].id);
      setTempName(profiles[0].name);
    } else if (profiles.length > 1 && viewMode === 'edit' && !selectedProfileId) {
      // Fallback
      setSelectedProfileId(profiles[0].id);
      setTempName(profiles[0].name);
    }
  }, [profiles.length, profiles, viewMode, selectedProfileId]);

  const handleEditProfile = (id: string) => {
    const profile = profiles.find(p => p.id === id);
    if (profile) {
      setSelectedProfileId(id);
      setTempName(profile.name);
      setViewMode('edit');
    }
  };

  const handleCreate = () => {
    if (onCreate) {
      const newId = onCreate();
      // Auto switch to edit mode for the new item
      setTimeout(() => {
        handleEditProfile(newId);
      }, 50);
    }
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedProfileId(null);
  };

  const handleSaveName = () => {
    if (selectedProfileId && onUpdateName) {
      onUpdateName(selectedProfileId, tempName);
      setEditingName(false);
    }
  };

  // Logic to determine if we show list or edit
  const isSingleProfile = profiles.length === 1;
  const showList = viewMode === 'list' && profiles.length > 1;

  // Determine active profile for edit view
  const effectiveProfileId = isSingleProfile && profiles.length > 0 ? profiles[0].id : selectedProfileId;
  const effectiveProfile = profiles.find(p => p.id === effectiveProfileId);

  // Sync temp name if profile changes externally or via switching
  useEffect(() => {
    if (effectiveProfile && !editingName) {
       setTempName(effectiveProfile.name);
    }
  }, [effectiveProfile, editingName]);

  const languages = [
    { id: 'zh-CN', label: '简体中文', isDefault: true },
    { id: 'ja', label: '日本語' },
    { id: 'fil', label: 'Filipino' },
    { id: 'en', label: 'English' },
    { id: 'ms', label: 'Bahasa Melayu' },
    { id: 'ru', label: 'Русский' },
    { id: 'id', label: 'Bahasa Indonesia' },
  ];

  const renderLangTabs = () => (
    <div className="flex items-center space-x-1 border-b border-gray-100 mb-6 overflow-x-auto no-scrollbar">
      {languages.map(lang => (
        <button
          key={lang.id}
          onClick={() => setActiveLang(lang.id)}
          className={`
            px-4 py-2 text-sm font-medium whitespace-nowrap border-b-2 transition-colors
            ${activeLang === lang.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}
          `}
        >
          {lang.label}
          {lang.isDefault && <span className="ml-1 text-xs bg-blue-100 text-blue-600 px-1.5 rounded">{t('chat.defaultFallback')}</span>}
        </button>
      ))}
      <button className="p-1 text-gray-400 hover:text-blue-600 ml-2">
         <Info size={14} />
      </button>
    </div>
  );

  const LanguageSettingsSection = () => (
    <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
        <div className="flex items-center mb-6">
           <Globe className="text-blue-600 mr-2" size={20} />
           <h2 className="text-lg font-bold text-gray-800">{t('chat.langSettings')}</h2>
        </div>
        
        <div className="space-y-6">
           <div>
             <label className="block text-sm text-gray-600 mb-2 flex items-center">
               {t('chat.defaultLang')} <Info size={14} className="ml-1 text-gray-400"/>
             </label>
             <div className="w-64 relative">
                <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm appearance-none bg-gray-50 focus:bg-white focus:border-blue-500 outline-none">
                  <option>{t('chat.simpleChinese')}</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 text-gray-400 pointer-events-none" size={16} />
             </div>
           </div>
           
           <div className="flex items-center">
             <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" defaultChecked />
             <span className="ml-2 text-sm text-gray-700 font-medium">{t('chat.multiLang')}</span>
             <Info size={14} className="ml-1 text-gray-400"/>
             <span className="ml-2 px-1 bg-orange-100 text-orange-500 text-[10px] rounded border border-orange-200">PRO</span>
           </div>
           
           <div className="pl-6">
             <p className="text-xs text-gray-400 mb-3">{t('chat.multiLangHint')} <a href="#" className="text-blue-600 hover:underline">{t('chat.viewDocs')}</a></p>
             <div className="flex flex-wrap gap-2">
                {languages.map(lang => (
                   <div key={lang.id} className="bg-gray-100 text-gray-700 px-3 py-1.5 rounded text-sm flex items-center">
                      {lang.label}
                      {lang.isDefault && <span className="text-gray-400 ml-1 text-xs">({t('chat.defaultFallback')})</span>}
                   </div>
                ))}
                <button className="bg-blue-50 text-blue-600 px-3 py-1.5 rounded text-sm hover:bg-blue-100 flex items-center">
                   <Plus size={14} className="mr-1" /> {t('chat.add')}
                </button>
             </div>
           </div>
        </div>
      </div>
  );

  const ReceptionSettingsSection = () => {
    const [receptionType, setReceptionType] = useState<'auto' | 'manual'>('manual');
    const [timeoutSeconds, setTimeoutSeconds] = useState(30);
    const [restAfterTimeout, setRestAfterTimeout] = useState(true);

    return (
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6">
        <div className="flex items-center mb-6">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2">
             <User size={16} className="text-blue-600" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">{t('chat.receptionMethod')}</h2>
        </div>

        <div className="space-y-6">
          {/* Radio Group */}
          <div className="flex items-center space-x-8">
            <label className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="reception" 
                className="hidden" 
                checked={receptionType === 'auto'}
                onChange={() => setReceptionType('auto')}
              />
              <div className={`w-4 h-4 rounded-full border mr-2 flex items-center justify-center ${receptionType === 'auto' ? 'border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                {receptionType === 'auto' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
              </div>
              <span className={`text-sm ${receptionType === 'auto' ? 'text-gray-800 font-medium' : 'text-gray-600'}`}>{t('chat.autoReception')}</span>
            </label>

            <label className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="reception" 
                className="hidden"
                checked={receptionType === 'manual'}
                onChange={() => setReceptionType('manual')}
              />
              <div className={`w-4 h-4 rounded-full border mr-2 flex items-center justify-center ${receptionType === 'manual' ? 'border-blue-600' : 'border-gray-300 group-hover:border-blue-400'}`}>
                {receptionType === 'manual' && <div className="w-2 h-2 rounded-full bg-blue-600"></div>}
              </div>
              <span className={`text-sm ${receptionType === 'manual' ? 'text-gray-800 font-medium' : 'text-gray-600'}`}>{t('chat.manualReception')}</span>
            </label>
          </div>

          {/* Configuration */}
          <div className="flex items-center space-x-2 text-sm text-gray-600">
             <span>{t('chat.timeoutPrefix')}</span>
             <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                <button 
                  className="px-2 py-1 hover:bg-gray-100 border-r border-gray-300 text-gray-500"
                  onClick={() => setTimeoutSeconds(prev => Math.max(1, prev - 1))}
                >
                  <Minus size={12} />
                </button>
                <input 
                  type="text" 
                  value={timeoutSeconds} 
                  onChange={(e) => setTimeoutSeconds(Number(e.target.value) || 0)}
                  className="w-12 text-center py-1 outline-none text-gray-800 font-mono" 
                />
                <button 
                  className="px-2 py-1 hover:bg-gray-100 border-l border-gray-300 text-gray-500"
                  onClick={() => setTimeoutSeconds(prev => prev + 1)}
                >
                  <Plus size={12} />
                </button>
             </div>
             <span>{t('chat.timeoutSuffix')}</span>
          </div>

          <div className="flex items-center">
             <span className="text-sm text-gray-600 mr-4">{t('chat.timeoutBreak')}</span>
             <div 
               className={`w-11 h-6 rounded-full p-1 cursor-pointer transition-colors ${restAfterTimeout ? 'bg-blue-600' : 'bg-gray-300'}`}
               onClick={() => setRestAfterTimeout(!restAfterTimeout)}
             >
                <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${restAfterTimeout ? 'translate-x-5' : ''}`}></div>
             </div>
          </div>
        </div>
      </div>
    );
  };

  // ----- LIST VIEW RENDER -----
  if (showList) {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('chat.title')}</h1>
        {/* Global Settings Block */}
        <LanguageSettingsSection />
        <ReceptionSettingsSection />
        
        <div className="flex justify-between items-center mb-6">
           <h2 className="text-lg font-bold text-gray-800">{t('chat.configList')}</h2>
           <button 
             onClick={handleCreate}
             className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center shadow-sm"
           >
             <Plus size={16} className="mr-1" />
             {t('chat.newConfig')}
           </button>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 min-h-[400px]">
          {profiles.length > 0 ? (
             <table className="w-full text-left">
               <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                  <tr>
                     <th className="px-6 py-4 font-medium">{t('chat.configName')}</th>
                     <th className="px-6 py-4 font-medium">{t('chat.configId')}</th>
                     <th className="px-6 py-4 font-medium">{t('chat.updateTime')}</th>
                     <th className="px-6 py-4 font-medium text-right">{t('chat.actions')}</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100 text-sm">
                  {profiles.map(profile => (
                    <tr key={profile.id} className="hover:bg-gray-50 transition-colors cursor-pointer" onClick={() => handleEditProfile(profile.id)}>
                       <td className="px-6 py-4">
                          <div className="flex items-center">
                             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3 text-blue-600">
                                <MessageCircle size={18} />
                             </div>
                             <span className="font-medium text-gray-800">{profile.name}</span>
                          </div>
                       </td>
                       <td className="px-6 py-4 text-gray-500 font-mono text-xs w-32">
                          {profile.id}
                       </td>
                       <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                          {profile.updatedAt}
                       </td>
                       <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end space-x-4">
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                handleEditProfile(profile.id);
                              }}
                              className="font-medium text-blue-600 hover:text-blue-800"
                            >
                               {t('chat.edit')}
                            </button>
                            <button 
                              onClick={(e) => {
                                e.stopPropagation(); // CRITICAL: Stop propagation so row click doesn't trigger edit
                                onDelete?.(profile.id);
                              }}
                              className="font-medium text-gray-400 hover:text-red-500"
                            >
                               {t('chat.delete')}
                            </button>
                          </div>
                       </td>
                    </tr>
                  ))}
               </tbody>
             </table>
          ) : (
             <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <MessageSquare size={48} className="mb-4 opacity-20" />
                <p>{t('chat.noConfig')}</p>
             </div>
          )}
        </div>
      </div>
    );
  }

  // ----- EDIT VIEW RENDER -----
  if (!effectiveProfile) return null;

  return (
    <div className="p-8 bg-gray-50 min-h-screen space-y-6">
      {/* Header Logic */}
      <div className="flex items-center mb-6">
        
        {/* CASE 1: Single Profile Mode - Show Standard Title */}
        {isSingleProfile ? (
           <div className="flex items-center w-full">
              <h1 className="text-2xl font-bold text-gray-800">{t('chat.titleSingle')}</h1>
              <button 
                  onClick={handleCreate}
                  className="bg-white text-blue-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-50 flex items-center shadow-sm border border-blue-200 transition-colors ml-4"
                >
                  <Plus size={14} className="mr-1" />
                  {t('chat.newConfig')}
                </button>
           </div>
        ) : (
        /* CASE 2: Multi Profile Mode - Show Switcher Header */
           <>
              <button onClick={handleBackToList} className="mr-4 p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-600">
                 <ArrowLeft size={20} />
              </button>

              <div className="flex items-center">
                   {/* Profile Name & Editor */}
                   {editingName ? (
                      <div className="flex items-center mr-4">
                         <input 
                            value={tempName} 
                            onChange={(e) => setTempName(e.target.value)}
                            className="border border-blue-500 rounded px-2 py-1 text-2xl font-bold text-gray-800 mr-2 outline-none w-64"
                            autoFocus
                         />
                         <button onClick={handleSaveName} className="text-blue-600 text-sm font-medium">{t('chat.save')}</button>
                      </div>
                   ) : (
                      <div className="flex items-center group cursor-pointer mr-2" onClick={() => setEditingName(true)}>
                         <h1 className="text-2xl font-bold text-gray-800">{tempName}</h1>
                         <Edit2 size={16} className="ml-2 text-gray-400 opacity-0 group-hover:opacity-100" />
                      </div>
                   )}

                   {/* Switcher Button */}
                   <div className="relative" ref={switcherRef}>
                      <button 
                        onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
                        className="p-1.5 hover:bg-gray-200 rounded text-gray-500 hover:text-blue-600 transition-colors"
                        title={t('chat.switchConfig')}
                      >
                        <RefreshCw size={18} />
                      </button>

                      {isSwitcherOpen && (
                         <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                            <div className="bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-500 border-b border-gray-100">{t('chat.switchConfig')}</div>
                            <div className="max-h-60 overflow-y-auto">
                               {profiles.map(p => (
                                  <button
                                    key={p.id}
                                    onClick={() => {
                                      handleEditProfile(p.id);
                                      setIsSwitcherOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-sm hover:bg-blue-50 flex items-center justify-between group ${p.id === effectiveProfile.id ? 'bg-blue-50/50 text-blue-600' : 'text-gray-700'}`}
                                  >
                                     <span className="truncate">{p.name}</span>
                                     {p.id === effectiveProfile.id && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
                                  </button>
                               ))}
                            </div>
                            <div className="border-t border-gray-100 p-2">
                               <button 
                                 onClick={() => {
                                    handleCreate();
                                    setIsSwitcherOpen(false);
                                 }}
                                 className="w-full text-center text-xs text-blue-600 hover:underline py-1"
                               >
                                 + {t('chat.newConfig')}
                               </button>
                            </div>
                         </div>
                      )}
                   </div>
              </div>
           </>
        )}
      </div>

      {/* Language & Reception Section: Shown here ONLY if Single Profile (Default state). 
          If in Multi-Profile Edit mode, these are hidden as they are global/parent settings. */}
      {isSingleProfile && (
        <>
          <LanguageSettingsSection />
          <ReceptionSettingsSection />
        </>
      )}

      {/* Prompts Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <div className="flex items-center mb-6">
           <Info className="text-blue-600 mr-2" size={20} />
           <h2 className="text-lg font-bold text-gray-800">{t('chat.prompts')}</h2>
        </div>
        {renderLangTabs()}
        
        <div className="space-y-6">
           <div className="flex items-center mb-3">
               <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300" defaultChecked />
               <span className="ml-2 text-sm text-gray-700 font-medium">{t('chat.welcome')}</span>
           </div>
           <div className="pl-6">
              <textarea 
                className="w-full p-3 h-24 border border-gray-200 rounded text-sm resize-none"
                defaultValue={t('chat.welcome')}
              />
           </div>

           <div className="pt-4 border-t border-gray-50">
              <div className="flex items-center mb-2">
                 <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300" defaultChecked />
                 <span className="ml-2 text-sm text-gray-700 font-medium">{t('chat.agentConnecting')}</span>
              </div>
              <div className="pl-6 mb-4">
                 <div className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-700">{t('chat.agentConnecting')}... ${'{StaffNickName}'}</div>
              </div>

              <div className="flex items-center mb-2">
                 <input type="checkbox" className="w-4 h-4 text-blue-600 rounded border-gray-300" defaultChecked />
                 <span className="ml-2 text-sm text-gray-700 font-medium">{t('chat.transferSuccess')}</span>
              </div>
              <div className="pl-6">
                 <div className="bg-gray-50 border border-gray-200 rounded p-3 text-sm text-gray-700">{t('chat.transferSuccess')} ${'{StaffNickName}'}</div>
              </div>
           </div>
        </div>
      </div>
      
      {/* Assignment Strategy */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
         <div className="flex items-center mb-6">
            <User className="text-blue-600 mr-2" size={20} />
            <h2 className="text-lg font-bold text-gray-800">{t('chat.assignStrategy')}</h2>
         </div>
         {renderLangTabs()}
         <div className="space-y-6">
            <div className="flex space-x-6 text-sm">
                <label className="flex items-center cursor-pointer text-gray-500">
                   <div className="w-4 h-4 rounded-full border border-gray-300 mr-2"></div>
                   {t('chat.autoAssign')}
                </label>
                <label className="flex items-center cursor-pointer">
                   <div className="w-4 h-4 rounded-full border-4 border-blue-600 mr-2"></div>
                   {t('chat.userSelectGroup')}
                </label>
            </div>
         </div>
      </div>

      <div className="fixed bottom-0 left-64 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 flex items-center pl-10">
         <button 
           onClick={handleBackToList}
           className="bg-blue-600 text-white px-8 py-2 rounded-full font-medium hover:bg-blue-700 shadow-sm"
         >
           {t('chat.save')}
         </button>
      </div>
      <div className="h-16"></div> 
    </div>
  );
};