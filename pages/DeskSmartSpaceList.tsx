import React from 'react';
import { Box, Plus, Settings, MessageSquare, MoreHorizontal } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface DeskSmartSpaceListProps {
  onNavigateDetail: () => void;
}

export const DeskSmartSpaceListPage: React.FC<DeskSmartSpaceListProps> = ({ onNavigateDetail }) => {
  const { t } = useLanguage();
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">{t('smartSpaceList.title')}</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center shadow-sm">
          <Plus size={16} className="mr-1" />
          {t('smartSpaceList.newSpace')}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {/* Mock Smart Space Card */}
        <div 
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all cursor-pointer group relative"
          onClick={onNavigateDetail}
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
              <Box size={24} />
            </div>
            <button className="p-1 hover:bg-gray-100 rounded text-gray-400">
               <MoreHorizontal size={18} />
            </button>
          </div>
          
          <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
            {t('smartSpaceList.defaultCS')}
          </h3>
          <p className="text-sm text-gray-500 mb-6 line-clamp-2">
            {t('smartSpaceList.defaultCSDesc')}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-gray-50">
             <div className="flex space-x-2 text-xs text-gray-500">
                <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded border border-green-100">{t('smartSpaceList.enabled')}</span>
             </div>
             <span className="text-xs text-gray-400">{t('smartSpaceList.updatedAgo')}</span>
          </div>
        </div>

        {/* Add New Placeholder */}
        <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:text-blue-500 hover:bg-blue-50 transition-all cursor-pointer h-[220px]">
           <Plus size={32} className="mb-3 opacity-50" />
           <span className="text-sm font-medium">{t('smartSpaceList.createNew')}</span>
        </div>
      </div>
    </div>
  );
};
