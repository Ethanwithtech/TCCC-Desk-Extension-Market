import React, { useState } from 'react';
import { Plus, Bot, Cloud, ShoppingBag, Info, ChevronDown, ChevronUp, AlertCircle, Copy, Check } from 'lucide-react';
import { Robot } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface SmartRobotListProps {
  robots: Robot[];
  onNavigateCreate: (type: 'internal' | 'external') => void;
  onNavigateDetail: (id: string) => void;
  onEditRobot: (id: string, type: 'internal' | 'external') => void;
  onToggleRobot: (id: string) => void;
  onDeleteRobot: (id: string) => void;
  onCopyRobot: (id: string) => void;
}

export const SmartRobotList: React.FC<SmartRobotListProps> = ({ 
  robots, 
  onNavigateCreate, 
  onNavigateDetail,
  onEditRobot,
  onToggleRobot,
  onDeleteRobot,
  onCopyRobot
}) => {
  const { t } = useLanguage();
  const [showTemplates, setShowTemplates] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const hasUnpublished = robots.some(r => r.hasUnpublishedChanges);

  const handleExternalCreateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigateCreate('external');
  };

  const handleCopyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Unpublished Changes Banner */}
      {showBanner && hasUnpublished && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-6 flex items-start justify-between animate-in fade-in slide-in-from-top-2">
           <div className="flex items-start">
              <AlertCircle size={18} className="text-orange-600 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                 <h4 className="text-sm font-bold text-orange-800 mb-1">{t('robotList.unpublishedTitle')}</h4>
                 <p className="text-xs text-orange-700">{t('robotList.unpublishedDesc')}</p>
              </div>
           </div>
           <button 
             onClick={() => setShowBanner(false)}
             className="text-orange-400 hover:text-orange-600 text-xs"
           >
             {t('common.close')}
           </button>
        </div>
      )}

      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('robotList.title')}</h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-6">{t('robotList.newAgent')}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Create Desk Robot */}
          <div 
            className="border border-gray-200 rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-all h-64 flex flex-col cursor-pointer bg-white"
            onClick={() => onNavigateCreate('internal')}
          >
             <div className="flex items-center mb-4">
               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mr-3"><Bot size={20} /></div>
               <h3 className="font-bold text-gray-800">{t('robotList.createDesk')}</h3>
             </div>
             <p className="text-sm text-gray-500 mb-6 flex-1">
               {t('robotList.createDeskDesc')}
             </p>
             <div className="mt-auto flex justify-center">
               <button 
                  className="px-6 py-2 border border-blue-600 text-blue-600 rounded-full text-sm hover:bg-blue-50 transition-colors"
               >
                 {t('robotList.createNow')}
               </button>
             </div>
             <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-tl from-blue-50 to-transparent rounded-full pointer-events-none"></div>
          </div>

          {/* Create External Robot */}
          <div 
            className="border border-gray-200 rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-all h-64 flex flex-col cursor-pointer bg-white"
            onClick={handleExternalCreateClick}
          >
            <div className="flex items-center mb-4">
               <div className="p-2 bg-purple-50 text-purple-600 rounded-lg mr-3"><Cloud size={20} /></div>
               <h3 className="font-bold text-gray-800">{t('robotList.createExternal')}</h3>
            </div>
            <p className="text-sm text-gray-500 mb-6 flex-1">
               {t('robotList.createExternalDesc')}
            </p>
            <div className="mt-auto flex justify-center">
               <button 
                  className="px-6 py-2 border border-purple-600 text-purple-600 rounded-full text-sm hover:bg-purple-50 transition-colors"
               >
                 {t('robotList.createNow')}
               </button>
            </div>
            <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-tl from-purple-50 to-transparent rounded-full pointer-events-none"></div>
          </div>
        </div>

        {/* Templates Toggle */}
        <div className="border-t border-gray-100 pt-4">
           <button 
             onClick={() => setShowTemplates(!showTemplates)}
             className="flex items-center text-sm text-gray-500 hover:text-blue-600 transition-colors"
           >
              {showTemplates ? <ChevronUp size={16} className="mr-1" /> : <ChevronDown size={16} className="mr-1" />}
              {showTemplates ? t('robotList.collapseTemplates') : t('robotList.expandTemplates')}
           </button>

           {showTemplates && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 animate-in fade-in slide-in-from-top-2">
                <div className="border border-gray-200 rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-all h-64 flex flex-col bg-white">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg mr-3"><ShoppingBag size={20} /></div>
                    <h3 className="font-bold text-gray-800">{t('robotList.ecommerceBot')}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-6 flex-1">{t('robotList.ecommerceBotDesc')}</p>
                  <div className="mt-auto flex justify-center">
                    <button className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-full text-sm hover:bg-indigo-50 transition-colors">
                      {t('robotList.useTemplate')}
                    </button>
                  </div>
                  <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-gradient-to-tl from-indigo-50 to-transparent rounded-full pointer-events-none"></div>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* List Section */}
      <div className="bg-white rounded-lg border border-gray-200 min-h-[400px]">
         <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">{t('robotList.myAgents')}</h2>
            {robots.length === 0 && (
              <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm">
                 <Info size={16} className="mr-2" />
                 {t('robotList.newbieHint')}
              </div>
            )}
         </div>

         {robots.length > 0 ? (
           <table className="w-full text-left">
             <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                <tr>
                   <th className="px-6 py-4 font-medium">{t('robotList.agentName')}</th>
                   <th className="px-6 py-4 font-medium">{t('robotList.robotId')}</th>
                   <th className="px-6 py-4 font-medium">{t('robotList.type')}</th>
                   <th className="px-6 py-4 font-medium">{t('robotList.status')}</th>
                   <th className="px-6 py-4 font-medium">{t('robotList.publishTime')}</th>
                   <th className="px-6 py-4 font-medium">{t('robotList.lastEditTime')}</th>
                   <th className="px-6 py-4 font-medium text-right">{t('robotList.actions')}</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-gray-100 text-sm">
                {robots.map(robot => (
                  <tr key={robot.id} className="hover:bg-gray-50 transition-colors">
                     <td className="px-6 py-4">
                        <div className="flex items-center">
                           <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3 text-gray-500">
                              <Bot size={18} />
                           </div>
                           <span className="font-medium text-gray-800">{robot.name}</span>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-500 font-mono text-xs w-40">
                        <div className="flex items-center group">
                           <span className="truncate mr-2">{robot.id}</span>
                           <button 
                             onClick={(e) => { e.stopPropagation(); handleCopyId(robot.id); }}
                             className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-blue-600 transition-opacity"
                             title={t('common.copyId')}
                           >
                             {copiedId === robot.id ? <Check size={12} className="text-green-500"/> : <Copy size={12} />}
                           </button>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-500">
                        {robot.type === 'internal' ? t('robotList.deskBot') : `${t('robotList.thirdParty')} (${robot.provider})`}
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center">
                           <span className={`w-2 h-2 rounded-full mr-2 ${robot.isEnabled ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                           <span className={robot.isEnabled ? 'text-green-600' : 'text-gray-400'}>
                             {robot.isEnabled ? t('robotList.enabled') : t('robotList.disabled')}
                           </span>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                        {robot.publishedAt || '-'}
                     </td>
                     <td className="px-6 py-4 text-gray-500 font-mono text-xs">
                        {robot.updatedAt}
                     </td>
                     <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end space-x-4">
                          <button 
                            onClick={(e) => { e.stopPropagation(); onToggleRobot(robot.id); }}
                            className={`font-medium transition-colors ${robot.isEnabled ? 'text-red-500 hover:text-red-700' : 'text-green-600 hover:text-green-700'}`}
                          >
                             {robot.isEnabled ? t('robotList.disable') : t('robotList.enable')}
                          </button>
                          
                          <button 
                            onClick={(e) => { e.stopPropagation(); onEditRobot(robot.id, robot.type); }}
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                             {t('robotList.edit')}
                          </button>
                          
                          <button 
                            onClick={(e) => { e.stopPropagation(); onCopyRobot(robot.id); }}
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                             {t('robotList.copy')}
                          </button>

                          <button 
                            type="button"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                onDeleteRobot(robot.id); 
                            }}
                            className="font-medium text-gray-400 hover:text-red-500"
                          >
                             {t('robotList.delete')}
                          </button>
                        </div>
                     </td>
                  </tr>
                ))}
             </tbody>
           </table>
         ) : (
           <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <Bot size={48} className="mb-4 opacity-20" />
              <p>{t('common.noData')}</p>
           </div>
         )}
      </div>
    </div>
  );
};
