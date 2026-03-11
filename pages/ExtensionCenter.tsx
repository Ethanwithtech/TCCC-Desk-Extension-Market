import React from 'react';
import { Search, Filter, Cloud, Bot, Globe, Zap, MessageSquare, Database } from 'lucide-react';
import { Robot } from '../types';

interface ExtensionCenterProps {
  onNavigateDetail: (id: string) => void;
  externalRobots: Robot[];
}

export const ExtensionCenterPage: React.FC<ExtensionCenterProps> = ({ onNavigateDetail, externalRobots }) => {
  const extensions = [
    { id: 'tencent-cloud', name: '腾讯云智能体开发平台', desc: '腾讯云官方智能体平台，通过 API Key 授权使用', type: '第三方机器人', icon: Cloud, color: 'text-blue-600' },
    { id: 'self-built', name: '自建机器人', desc: '接入本地搭建的机器人，通过回调地址对接', type: '第三方机器人', icon: Bot, color: 'text-green-600' },
    { id: 'google-search', name: 'Google搜索', desc: '全球最大的搜索引擎，支持多语言搜索...', type: '工具', icon: Globe, color: 'text-red-500' },
    { id: 'gemini', name: 'Gemini', desc: 'Google推出的多模态AI模型...', type: '模型', icon: Zap, color: 'text-purple-500' },
    { id: 'coze', name: '扣子', desc: '新一代 AI Bot 开发平台...', type: '第三方机器人', icon: MessageSquare, color: 'text-indigo-600' },
    { id: 'dify', name: 'Dify', desc: '开源的 LLM 应用开发平台...', type: '第三方机器人', icon: Database, color: 'text-blue-500' },
  ];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">扩展中心</h1>
      
      {/* Tabs - Simplified to just header */}
      <div className="flex space-x-6 border-b border-gray-200 mb-8">
        <button className="pb-3 border-b-2 border-blue-600 text-blue-600 font-medium">官方程序</button>
      </div>

      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8 text-center relative overflow-hidden border border-blue-100">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <h2 className="text-2xl font-bold text-gray-800 relative z-10">精选扩展程序，丰富客服功能</h2>
        <Bot className="absolute top-4 left-1/4 text-blue-200 opacity-50" size={32} />
        <Cloud className="absolute bottom-4 right-1/3 text-indigo-200 opacity-50" size={40} />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {extensions.map((item) => {
          // Check if any robot instance exists for this extension type
          const isInstalled = externalRobots.some(r => r.extensionId === item.id);
          
          return (
            <div 
              key={item.id} 
              className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow group relative cursor-pointer"
              onClick={() => onNavigateDetail(item.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg bg-gray-50 ${item.color}`}>
                    <item.icon size={24} />
                  </div>
                  <h3 className="font-semibold text-gray-800">{item.name}</h3>
                </div>
                {isInstalled && (
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">已配置</span>
                )}
              </div>
              
              <p className="text-sm text-gray-500 mb-6 h-10 overflow-hidden text-ellipsis leading-relaxed">
                {item.desc}
              </p>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs text-gray-400">{item.type}</span>
                <button className="text-gray-300 group-hover:text-blue-600 transition-colors">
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