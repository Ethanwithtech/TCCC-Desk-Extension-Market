import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, ExternalLink, X, PlusCircle, Pencil, Trash2 } from 'lucide-react';
import { Robot } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ExtensionDetailPageProps {
  id: string;
  onInstall: (name: string) => void;
  installedRobots: Robot[];
  onBack: () => void;
  onNavigateToRobots: () => void;
  onDeleteRobot: (id: string) => void;
  onUpdateRobot: (id: string, name: string) => void;
}

export const ExtensionDetailPage: React.FC<ExtensionDetailPageProps> = ({ 
  id, 
  onInstall, 
  installedRobots, 
  onBack,
  onNavigateToRobots,
  onDeleteRobot,
  onUpdateRobot
}) => {
  const { t } = useLanguage();
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [configSuccess, setConfigSuccess] = useState(false);
  const [configName, setConfigName] = useState('');
  
  // Edit mode state
  const [editingRobotId, setEditingRobotId] = useState<string | null>(null);

  // Content map based on ID (simplified for demo)
  const isTencent = id === 'tencent-cloud';
  const title = isTencent ? t('extDetail.tencentCloudPlatform') : t('extDetail.selfBuiltRobot');
  const desc = isTencent 
    ? t('extDetail.tencentCloudDesc')
    : t('extDetail.selfBuiltDesc');

  const handleOpenCreate = () => {
    setConfigName('');
    setEditingRobotId(null);
    setShowConfigModal(true);
  };

  const handleOpenEdit = (robot: Robot) => {
    setConfigName(robot.name);
    setEditingRobotId(robot.id);
    setShowConfigModal(true);
  };

  const handleSave = () => {
    if (!configName) {
      alert(t('extDetail.enterRobotName'));
      return;
    }
    
    // Simulate API call
    setTimeout(() => {
      if (editingRobotId) {
        onUpdateRobot(editingRobotId, configName);
      } else {
        onInstall(configName);
        setConfigSuccess(true); // Trigger success modal for new creations
      }
      setShowConfigModal(false);
      setConfigName('');
    }, 500);
  };

  const handleDelete = (id: string) => {
    // Delete action here usually doesn't need detailed confirmation if the parent App.tsx handles logic,
    // but App.tsx handleDeleteRobot has confirmation.
    onDeleteRobot(id);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="mr-4 p-2 hover:bg-gray-200 rounded-full transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 min-h-[600px]">
        {/* Robot List Section (Formerly API Key Config) */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('extDetail.robotList')}</h2>
          
          {installedRobots.length > 0 ? (
            <div className="bg-gray-50 rounded-lg border border-gray-200 p-2 mb-4">
              {installedRobots.map((robot) => (
                <div key={robot.id} className="flex justify-between items-center px-4 py-3 border-b border-gray-200 last:border-0 hover:bg-white transition-colors rounded">
                   <div className="flex items-center">
                     <span className="text-sm font-medium text-gray-800">{robot.name}</span>
                   </div>
                   <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleOpenEdit(robot)}
                        className="text-gray-400 hover:text-blue-600 transition-colors"
                        title={t('common.edit')}
                      >
                        <Pencil size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(robot.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        title={t('common.delete')}
                      >
                        <Trash2 size={16} />
                      </button>
                   </div>
                </div>
              ))}
              <div className="px-4 py-3">
                 <button 
                  onClick={handleOpenCreate}
                  className="text-blue-600 text-sm hover:underline font-medium flex items-center"
                 >
                   <PlusCircle size={14} className="mr-1" />
                   {t('extDetail.addRobot')}
                 </button>
              </div>
            </div>
          ) : (
             <button 
               onClick={handleOpenCreate}
               className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm flex items-center"
             >
               <PlusCircle size={16} className="mr-2" />
               {t('extDetail.addRobot')}
             </button>
          )}
        </div>

        {/* Description */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">{t('extDetail.funcDesc')}</h2>
          <p className="text-gray-600 leading-relaxed text-sm">
            {desc} <a href="#" className="text-blue-600 flex inline-flex items-center ml-1">{t('extDetail.learnMore')} <ExternalLink size={12} className="ml-1"/></a>
          </p>
        </div>

        {/* Usage Guide */}
        <div>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">{t('extDetail.usageGuide')}</h2>
          <p className="text-gray-600 text-sm mb-4">
             {t('extDetail.usageHint')} <span className="text-blue-600 cursor-pointer font-medium" onClick={onNavigateToRobots}>{t('extDetail.myAgents')}</span> {t('extDetail.enableHint')}
          </p>
          <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm border-2 border-dashed border-gray-300">
            {t('extDetail.demoImage')}
          </div>
        </div>
      </div>

      {/* Config Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-lg shadow-xl w-[600px] max-w-[90%] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
               <h3 className="font-bold text-gray-800">{t('extDetail.addRobotModal')}</h3>
               <button onClick={() => setShowConfigModal(false)} className="text-gray-400 hover:text-gray-600">
                 <X size={20} />
               </button>
            </div>
            
            <div className="p-8 space-y-6">
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">{t('extDetail.robotName')} <span className="text-red-500">*</span></label>
                 <input 
                   type="text" 
                   value={configName}
                   onChange={(e) => setConfigName(e.target.value)}
                   placeholder={t('extDetail.robotNamePlaceholder')} 
                   className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                 />
               </div>
               
               {isTencent ? (
                 <>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">{t('extDetail.tencentAppkey')} <span className="text-red-500">*</span></label>
                     <input type="text" placeholder={t('extDetail.tencentAppkeyPlaceholder')} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">{t('extDetail.tencentSecretId')} <span className="text-red-500">*</span></label>
                     <input type="text" placeholder={t('extDetail.tencentSecretIdPlaceholder')} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                   </div>

                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">{t('extDetail.tencentSecretKey')} <span className="text-red-500">*</span></label>
                     <input type="text" placeholder={t('extDetail.tencentSecretKeyPlaceholder')} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                   </div>
                 </>
               ) : (
                 <>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">{t('extDetail.webhookUrl')} <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="https://api.example.com/bot" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Token</label>
                      <input type="text" placeholder="Access Token" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500" />
                   </div>
                 </>
               )}
            </div>

            <div className="px-6 py-4 bg-gray-50 flex justify-center space-x-4">
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium text-sm shadow-sm"
              >
                {t('extDetail.save')}
              </button>
              <button 
                onClick={() => setShowConfigModal(false)}
                className="px-6 py-2 bg-white border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 font-medium text-sm"
              >
                {t('extDetail.cancel')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {configSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
           <div className="bg-white rounded-lg shadow-xl w-[400px] p-6 text-center">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <CheckCircle size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{t('extDetail.configSuccess')}</h3>
              <p className="text-gray-500 text-sm mb-6">{t('extDetail.configSuccessDesc')}</p>
              
              <div className="flex justify-center space-x-4">
                 <button 
                   onClick={onNavigateToRobots}
                   className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium text-sm"
                 >
                   {t('extDetail.goToAgents')}
                 </button>
                 <button 
                   onClick={() => setConfigSuccess(false)}
                   className="px-5 py-2 border border-gray-300 text-gray-600 rounded-full hover:bg-gray-50 font-medium text-sm"
                 >
                   {t('extDetail.stayHere')}
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};