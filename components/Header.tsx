import React from 'react';
import { User, ChevronDown } from 'lucide-react';

export const Header = () => {
  return (
    <div className="h-16 bg-blue-600 fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 shadow-md">
      <div className="flex items-center">
        <div className="text-white text-lg font-bold flex items-center">
          <div className="p-1 bg-white/20 rounded mr-2">
            <User size={20} className="text-white" />
          </div>
          智能客服管理端
        </div>
      </div>
      
      <div className="flex items-center space-x-6 text-white/90 text-sm">
        <a href="#" className="hover:text-white transition-colors">技术支持</a>
        <a href="#" className="hover:text-white transition-colors">文档中心</a>
        
        <div className="flex items-center cursor-pointer hover:text-white group relative">
          <span>中文</span>
          <ChevronDown size={14} className="ml-1" />
        </div>
        
        <div className="flex items-center cursor-pointer hover:text-white">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mr-2">
            <User size={16} />
          </div>
          <span>yuchendeng@...</span>
          <ChevronDown size={14} className="ml-1" />
        </div>
      </div>
    </div>
  );
};
