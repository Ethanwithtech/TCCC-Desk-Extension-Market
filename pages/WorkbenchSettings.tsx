import React from 'react';
import { Plus, GripVertical, CheckSquare, Info } from 'lucide-react';

export const WorkbenchSettingsPage = () => {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">工作台设置</h1>

      {/* Shortcuts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 p-1.5 rounded mr-3">
             <span className="text-blue-600 font-bold text-xs">≡</span> 
          </div>
          <h2 className="text-lg font-bold text-gray-800">快捷回复</h2>
        </div>

        <div className="flex gap-4 mb-6">
           <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded text-sm hover:bg-blue-50">添加快捷回复</button>
           <button className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded text-sm hover:bg-blue-50">批量添加</button>
        </div>

        <div className="flex min-h-[200px] border border-gray-100 rounded-lg overflow-hidden">
           {/* Sidebar */}
           <div className="w-48 bg-gray-50 border-r border-gray-100 p-2">
              <div className="px-3 py-2 bg-blue-50 text-blue-600 text-sm font-medium rounded flex items-center justify-between cursor-pointer">
                <span>默认分组</span>
              </div>
              <div className="px-3 py-2 text-gray-600 text-sm hover:bg-gray-100 rounded flex items-center cursor-pointer mt-1">
                <GripVertical size={12} className="mr-2 text-gray-400" />
                分组 2
              </div>
              <div className="px-3 py-2 text-gray-600 text-sm hover:bg-gray-100 rounded flex items-center cursor-pointer mt-1">
                <GripVertical size={12} className="mr-2 text-gray-400" />
                shyfge
              </div>
              <button className="w-full text-left px-3 py-2 text-gray-400 text-sm hover:text-gray-600 mt-2">
                + 添加分类
              </button>
           </div>
           
           {/* Table */}
           <div className="flex-1">
              <div className="grid grid-cols-12 text-sm text-gray-500 border-b border-gray-100 p-3 bg-gray-50/50">
                <div className="col-span-3">标题</div>
                <div className="col-span-7">内容</div>
                <div className="col-span-2 text-right">操作</div>
              </div>
              <div className="grid grid-cols-12 text-sm text-gray-700 p-4 hover:bg-gray-50 border-b border-gray-100 group">
                <div className="col-span-3 flex items-center"><GripVertical size={14} className="mr-2 text-gray-300" /> 回复 2</div>
                <div className="col-span-7 truncate text-gray-500">1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111...</div>
                <div className="col-span-2 text-right opacity-0 group-hover:opacity-100">
                  <button className="text-blue-600 mr-2">编辑</button>
                  <button className="text-blue-600">删除</button>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* General */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 p-1.5 rounded mr-3">
             <span className="text-blue-600 font-bold text-xs">#</span> 
          </div>
          <h2 className="text-lg font-bold text-gray-800">通用</h2>
        </div>
        
        <div className="space-y-6 pl-10">
          <div className="flex items-center">
            <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white mr-3">
              <CheckSquare size={14} />
            </div>
            <span className="text-gray-700 text-sm font-medium">查看机器人对话</span>
            <Info size={14} className="ml-2 text-gray-400" />
            <span className="ml-2 px-1 bg-orange-100 text-orange-500 text-[10px] rounded border border-orange-200">PRO</span>
          </div>

          <div>
             <div className="flex items-center mb-1">
                <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white mr-3">
                  <CheckSquare size={14} />
                </div>
                <span className="text-gray-700 text-sm font-medium">显示消息阅读状态</span>
             </div>
             <p className="text-xs text-gray-400 ml-8">开启后，可在工作台会话中查看是否已读消息。仅支持"网页H5"、"应用"用户端</p>
          </div>

          <div className="ml-8 mt-4">
             <button className="px-6 py-1.5 bg-blue-200 text-white rounded cursor-not-allowed text-sm">保存</button>
          </div>
        </div>
      </div>

       {/* Status */}
       <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-6">
          <div className="bg-blue-100 p-1.5 rounded mr-3">
             <span className="text-blue-600 font-bold text-xs">●</span> 
          </div>
          <h2 className="text-lg font-bold text-gray-800">客服状态</h2>
        </div>
        <div className="pl-10">
          <p className="text-sm text-gray-600 mb-2">客服上线后默认状态</p>
          {/* Content cut off in screenshot, simulating placeholder */}
          <div className="h-10"></div>
        </div>
       </div>

    </div>
  );
};
