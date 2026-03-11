import React, { useState } from 'react';
import { Plus, Bot, Cloud, ShoppingBag, Info, ChevronDown, ChevronUp, AlertCircle, Copy, Check } from 'lucide-react';
import { Robot } from '../types';

interface SmartRobotListProps {
  robots: Robot[];
  onNavigateCreate: (type: 'internal' | 'external') => void;
  onNavigateDetail: (id: string) => void; // Navigates to extension detail
  onEditRobot: (id: string, type: 'internal' | 'external') => void; // Edits instance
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
  const [showTemplates, setShowTemplates] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const hasUnpublished = robots.some(r => r.hasUnpublishedChanges);

  // Handle external robot creation flow
  const handleExternalCreateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigateCreate('external'); // Triggers parent's modal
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
                 <h4 className="text-sm font-bold text-orange-800 mb-1">存在未发布的修改</h4>
                 <p className="text-xs text-orange-700">部分机器人配置已更新但尚未发布到线上环境。请进入机器人详情页进行发布操作，以使最新配置生效。</p>
              </div>
           </div>
           <button 
             onClick={() => setShowBanner(false)}
             className="text-orange-400 hover:text-orange-600 text-xs"
           >
             关闭
           </button>
        </div>
      )}

      <h1 className="text-2xl font-bold text-gray-800 mb-6">智能体管理</h1>

      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <h2 className="text-lg font-bold text-gray-800 mb-6">新建智能体</h2>
        
        {/* Main Creation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Create Desk Robot */}
          <div 
            className="border border-gray-200 rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-all h-64 flex flex-col cursor-pointer bg-white"
            onClick={() => onNavigateCreate('internal')}
          >
             <div className="flex items-center mb-4">
               <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mr-3"><Bot size={20} /></div>
               <h3 className="font-bold text-gray-800">创建Desk智能机器人</h3>
             </div>
             <p className="text-sm text-gray-500 mb-6 flex-1">
               基于腾讯云强大的知识引擎，快速构建企业级智能问答机器人。支持文档解析、多轮对话。
             </p>
             <div className="mt-auto flex justify-center">
               <button 
                  className="px-6 py-2 border border-blue-600 text-blue-600 rounded-full text-sm hover:bg-blue-50 transition-colors"
               >
                 立即创建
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
               <h3 className="font-bold text-gray-800">创建第三方机器人</h3>
            </div>
            <p className="text-sm text-gray-500 mb-6 flex-1">
               连接外部 AI 平台（如 Coze, Dify）或自建服务，实现更丰富的业务场景集成。
            </p>
            <div className="mt-auto flex justify-center">
               <button 
                  className="px-6 py-2 border border-purple-600 text-purple-600 rounded-full text-sm hover:bg-purple-50 transition-colors"
               >
                 立即创建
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
              {showTemplates ? '收起内部机器人模版' : '展开内部机器人模版'}
           </button>

           {/* Templates Section (Collapsible) */}
           {showTemplates && (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 animate-in fade-in slide-in-from-top-2">
                {/* Template: Ecommerce */}
                <div className="border border-gray-200 rounded-xl p-6 relative overflow-hidden group hover:shadow-md transition-all h-64 flex flex-col bg-white">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg mr-3"><ShoppingBag size={20} /></div>
                    <h3 className="font-bold text-gray-800">电商智能机器人</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-6 flex-1">预置电商话术与流程，快速处理售前售后咨询。</p>
                  <div className="mt-auto flex justify-center">
                    <button className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-full text-sm hover:bg-indigo-50 transition-colors">
                      使用模版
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
            <h2 className="text-lg font-bold text-gray-800">我的智能体</h2>
            {robots.length === 0 && (
              <div className="flex items-center bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm">
                 <Info size={16} className="mr-2" />
                 新手提示：暂无智能体，请点击上方卡片创建内部机器人开始体验。
              </div>
            )}
         </div>

         {robots.length > 0 ? (
           <table className="w-full text-left">
             <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                <tr>
                   <th className="px-6 py-4 font-medium">智能体名称</th>
                   <th className="px-6 py-4 font-medium">机器人ID</th>
                   <th className="px-6 py-4 font-medium">类型</th>
                   <th className="px-6 py-4 font-medium">状态</th>
                   <th className="px-6 py-4 font-medium">发布时间</th>
                   <th className="px-6 py-4 font-medium">最后编辑时间</th>
                   <th className="px-6 py-4 font-medium text-right">操作</th>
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
                             title="复制ID"
                           >
                             {copiedId === robot.id ? <Check size={12} className="text-green-500"/> : <Copy size={12} />}
                           </button>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-500">
                        {robot.type === 'internal' ? 'Desk智能机器人' : `第三方 (${robot.provider})`}
                     </td>
                     <td className="px-6 py-4">
                        <div className="flex items-center">
                           <span className={`w-2 h-2 rounded-full mr-2 ${robot.isEnabled ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                           <span className={robot.isEnabled ? 'text-green-600' : 'text-gray-400'}>
                             {robot.isEnabled ? '已启用' : '已停用'}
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
                             {robot.isEnabled ? '停用' : '启用'}
                          </button>
                          
                          <button 
                            onClick={(e) => { e.stopPropagation(); onEditRobot(robot.id, robot.type); }}
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                             编辑
                          </button>
                          
                          <button 
                            onClick={(e) => { e.stopPropagation(); onCopyRobot(robot.id); }}
                            className="font-medium text-blue-600 hover:text-blue-800"
                          >
                             复制
                          </button>

                          <button 
                            type="button"
                            onClick={(e) => { 
                                e.stopPropagation(); 
                                onDeleteRobot(robot.id); 
                            }}
                            className="font-medium text-gray-400 hover:text-red-500"
                          >
                             删除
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
              <p>暂无数据</p>
           </div>
         )}
      </div>
    </div>
  );
};