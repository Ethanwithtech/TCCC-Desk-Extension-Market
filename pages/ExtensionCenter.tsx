import React from 'react';
import { Search, Filter, Cloud, Bot, Globe, Zap, MessageSquare, Database, BrainCircuit } from 'lucide-react';
import { Robot } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ExtensionCenterProps {
  onNavigateDetail: (id: string) => void;
  externalRobots: Robot[];
}

export const ExtensionCenterPage: React.FC<ExtensionCenterProps> = ({ onNavigateDetail, externalRobots }) => {
  const { t } = useLanguage();

  const extensions = [
    { id: 'deskclaw', name: 'DeskClaw', desc: t('extension.deskclaw.desc'), type: t('extension.deskclaw.type'), icon: BrainCircuit, color: 'text-orange-500', featured: true },
    { id: 'tencent-cloud', name: t('extension.tencentCloud.name'), desc: t('extension.tencentCloud.desc'), type: t('extension.tencentCloud.type'), icon: Cloud, color: 'text-blue-600' },
    { id: 'self-built', name: t('extension.selfBuilt.name'), desc: t('extension.selfBuilt.desc'), type: t('extension.selfBuilt.type'), icon: Bot, color: 'text-green-600' },
    { id: 'google-search', name: t('extension.googleSearch.name'), desc: t('extension.googleSearch.desc'), type: t('extension.googleSearch.type'), icon: Globe, color: 'text-red-500' },
    { id: 'gemini', name: 'Gemini', desc: t('extension.gemini.desc'), type: t('extension.gemini.type'), icon: Zap, color: 'text-purple-500' },
    { id: 'coze', name: t('extension.coze.name'), desc: t('extension.coze.desc'), type: t('extension.coze.type'), icon: MessageSquare, color: 'text-indigo-600' },
    { id: 'dify', name: 'Dify', desc: t('extension.dify.desc'), type: t('extension.dify.type'), icon: Database, color: 'text-blue-500' },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">{t('extension.title')}</h1>
      
      <div className="flex space-x-6 border-b border-gray-200 mb-8">
        <button className="pb-3 border-b-2 border-blue-600 text-blue-600 font-medium">{t('extension.officialPrograms')}</button>
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8 text-center relative overflow-hidden border border-blue-100">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <h2 className="text-2xl font-bold text-gray-800 relative z-10">{t('extension.banner.title')}</h2>
        <Bot className="absolute top-4 left-1/4 text-blue-200 opacity-50" size={32} />
        <Cloud className="absolute bottom-4 right-1/3 text-indigo-200 opacity-50" size={40} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {extensions.map((item) => {
          const isInstalled = externalRobots.some(r => r.extensionId === item.id);
          const isFeatured = 'featured' in item && item.featured;
          
          return (
            <div 
              key={item.id} 
              className={`rounded-lg border p-5 hover:shadow-md transition-all group relative cursor-pointer ${
                isFeatured 
                  ? 'bg-gradient-to-br from-orange-50 to-amber-50 border-orange-200 hover:border-orange-400 hover:shadow-orange-100' 
                  : 'bg-white border-gray-200 hover:shadow-md'
              }`}
              onClick={() => onNavigateDetail(item.id)}
            >
              {isFeatured && (
                <span className="absolute top-3 right-3 text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full font-medium">NEW</span>
              )}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${isFeatured ? 'bg-orange-100' : 'bg-gray-50'} ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                </div>
                {isInstalled && (
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{t('extension.configured')}</span>
                )}
              </div>
              
              <p className="text-sm text-gray-500 mb-6 h-10 overflow-hidden text-ellipsis leading-relaxed">
                {item.desc}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-gray-400">{item.type}</span>
                <button className={`transition-colors ${isFeatured ? 'text-orange-300 group-hover:text-orange-600' : 'text-gray-300 group-hover:text-blue-600'}`}>
                  <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
