import React from 'react';
import { Save, MoreHorizontal, RotateCcw, MessageCircle, Send, ExternalLink, Settings } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface BasicConfigPageProps {
  isExternal?: boolean;
  robotName?: string;
  onNavigateToExtensions?: () => void;
}

export const BasicConfigPage: React.FC<BasicConfigPageProps> = ({ 
  isExternal = false, 
  robotName,
  onNavigateToExtensions
}) => {
  const { t } = useLanguage();
  const displayRobotName = robotName || t('basicConfig.defaultRobotName');

  if (isExternal) {
    return (
      <div className="flex flex-col h-full bg-gray-50 p-6">
         {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-800">{t('basicConfig.title')}</h1>
            <div className="bg-white px-3 py-1.5 rounded border border-gray-200 text-sm text-gray-600 flex items-center shadow-sm">
              <span>{t('basicConfig.currentRobot')}</span>
              <span className="font-medium ml-1 text-blue-600">{displayRobotName}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col items-center justify-center p-12 text-center">
           <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <Settings size={40} className="text-blue-500" />
           </div>
           <h2 className="text-xl font-bold text-gray-800 mb-3">{t('basicConfig.thirdPartyConfig')}</h2>
           <p className="text-gray-500 max-w-md mb-8">
             {t('basicConfig.thirdPartyHint')}
           </p>
           <button 
             onClick={onNavigateToExtensions}
             className="px-6 py-2.5 bg-blue-600 text-white rounded-full hover:bg-blue-700 font-medium shadow-sm flex items-center"
           >
             {t('basicConfig.goToExtConfig')}
             <ExternalLink size={16} className="ml-2" />
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-50 p-6 overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold text-gray-800">{t('basicConfig.title')}</h1>
          <div className="bg-white px-3 py-1.5 rounded border border-gray-200 text-sm text-gray-600 flex items-center shadow-sm">
            <span>{t('basicConfig.configMode')}</span>
            <span className="font-medium ml-1">{t('basicConfig.agent')} - <span className="text-blue-600">{displayRobotName}</span></span>
            <RotateCcw size={12} className="ml-2 text-gray-400 cursor-pointer" />
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 bg-white border border-gray-200 rounded hover:bg-gray-50">
            <MoreHorizontal size={18} className="text-gray-500" />
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium shadow-sm shadow-blue-200">
            {t('basicConfig.publish')}
          </button>
        </div>
      </div>

      {/* Main Content - Split Pane */}
      <div className="flex flex-1 gap-6 overflow-hidden">
        
        {/* Left: Configuration Form */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-y-auto">
          {/* Prompt Section */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center">
                <div className="bg-blue-100 p-1.5 rounded mr-2">
                  <FileIcon className="text-blue-600 w-4 h-4" />
                </div>
                <h3 className="font-bold text-lg text-gray-800">{t('basicConfig.prompt')}</h3>
              </div>
              <button className="px-4 py-1.5 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700">{t('basicConfig.save')}</button>
            </div>
            
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50/20 min-h-[300px]">
              <textarea 
                className="w-full h-full bg-transparent resize-none outline-none text-gray-700 font-mono text-sm leading-relaxed"
                rows={15}
                defaultValue={t('basicConfig.promptTemplate')}
              />
            </div>
          </div>

          <hr className="border-gray-100 my-8" />

          {/* Welcome Message Section */}
          <div className="mb-8">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-1.5 rounded mr-2">
                 <MessageIcon className="text-blue-600 w-4 h-4" />
              </div>
              <h3 className="font-bold text-lg text-gray-800">{t('basicConfig.welcome')}</h3>
            </div>
            <div className="text-sm text-gray-500 flex items-center">
              {t('basicConfig.welcomeHint')} 
              <span className="text-blue-600 ml-2 cursor-pointer hover:underline">{t('basicConfig.goToModify')}</span>
            </div>
          </div>
          
           <hr className="border-gray-100 my-8" />

           {/* Knowledge Base */}
           <div className="mb-8">
             <div className="flex items-center mb-4">
               <div className="bg-blue-100 p-1.5 rounded mr-2">
                  <DatabaseIcon className="text-blue-600 w-4 h-4" />
               </div>
               <h3 className="font-bold text-lg text-gray-800">{t('basicConfig.knowledgeBase')}</h3>
             </div>
             
             <div className="space-y-4">
               <div className="flex items-center justify-between py-2">
                 <span className="text-gray-700">{t('basicConfig.faq')}</span>
                 <ToggleSwitch checked={true} />
               </div>
               <div className="flex items-center justify-between py-2">
                 <span className="text-gray-700">{t('basicConfig.doc')}</span>
                 <ToggleSwitch checked={true} />
               </div>
               <div className="flex items-center justify-between py-2">
                 <span className="text-gray-700">{t('basicConfig.taskFlow')}</span>
                 <ToggleSwitch checked={true} />
               </div>
             </div>
           </div>

        </div>

        {/* Right: Phone Preview */}
        <div className="w-[380px] flex-shrink-0 flex justify-center">
          <div className="w-full max-w-[340px] bg-white rounded-[3rem] shadow-2xl border-[8px] border-white relative overflow-hidden h-[700px] ring-1 ring-gray-200">
            {/* Phone Notch/Header */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-blue-100/50 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-32 h-6 bg-white rounded-b-2xl shadow-sm z-20"></div>

            {/* Chat Header */}
            <div className="pt-14 px-4 pb-2 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="p-1.5 bg-blue-500 rounded-full text-white">
                  <MessageCircle size={16} fill="currentColor" />
                </div>
                <span className="font-medium text-gray-800">{t('basicConfig.hiSmartCS')}</span>
              </div>
              <RotateCcw size={16} className="text-blue-500" />
            </div>

            {/* Chat Area */}
            <div className="bg-gray-50 h-full pt-4 px-3 pb-20 overflow-y-auto">
              <div className="text-center text-xs text-gray-400 mb-4">11:11</div>
              
              <div className="flex justify-start mb-4">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-sm text-gray-700 leading-relaxed">
                  <p className="font-medium mb-2">{t('basicConfig.previewGreeting')}</p>
                  <p className="mb-2">{t('basicConfig.previewIntro')}</p>
                  <p>{t('basicConfig.previewAskHelp')}</p>
                </div>
              </div>

              <div className="text-center text-xs text-gray-400 mb-4">15:47</div>

              <div className="flex justify-start mb-4">
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-sm text-gray-700 leading-relaxed">
                  <p className="font-medium mb-2">{t('basicConfig.previewGreeting')}</p>
                  <p className="mb-2">{t('basicConfig.previewIntro')}</p>
                  <p>{t('basicConfig.previewAskHelp')}</p>
                </div>
              </div>
              
              {/* Scrollbar Mockup */}
              <div className="absolute right-1 top-1/2 h-24 w-1 bg-gray-300 rounded-full opacity-50"></div>
            </div>

            {/* Input Area */}
            <div className="absolute bottom-0 left-0 right-0 bg-white p-3 border-t border-gray-100">
               <div className="text-gray-400 text-sm mb-3">{t('basicConfig.inputMsg')}</div>
               <div className="flex justify-end">
                 <button className="bg-blue-600 text-white px-5 py-1.5 rounded text-sm hover:bg-blue-700">{t('basicConfig.send')}</button>
               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Helper Components for this page
const FileIcon = ({className}: {className?: string}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
);

const MessageIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
);

const DatabaseIcon = ({className}: {className?: string}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
);

const ToggleSwitch = ({checked}: {checked: boolean}) => (
  <div className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${checked ? 'bg-blue-600' : 'bg-gray-300'}`}>
    <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${checked ? 'translate-x-5' : ''}`}></div>
  </div>
);
