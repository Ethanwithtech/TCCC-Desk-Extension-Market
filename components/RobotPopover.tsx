import React, { useState } from 'react';
import { Power, Bot, Server, PlusCircle, Check, AlertCircle, ChevronRight, ChevronLeft } from 'lucide-react';
import { Robot } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface RobotPopoverProps {
  isOpen: boolean;
  onClose: () => void;
  isEnabled: boolean;
  onToggleEnabled: (enabled: boolean) => void;
  selectedType: 'internal' | 'external';
  onSelectType: (type: 'internal' | 'external') => void;
  selectedRobotId: string;
  onSelectRobot: (id: string) => void;
  externalRobots: Robot[];
  onNavigateToExtensions: () => void;
}

export const RobotPopover: React.FC<RobotPopoverProps> = ({
  isOpen,
  onClose,
  isEnabled,
  onToggleEnabled,
  selectedType,
  onSelectType,
  selectedRobotId,
  onSelectRobot,
  externalRobots,
  onNavigateToExtensions
}) => {
  const { t } = useLanguage();

  const INTERNAL_ROBOTS: Robot[] = [
    { id: 'int-1', name: t('popover.preSalesBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
    { id: 'int-2', name: t('popover.afterSalesBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
    { id: 'int-3', name: t('popover.nightShiftBot'), type: 'internal', isEnabled: true, updatedAt: '2024-01-01 00:00:00' },
  ];
  // Navigation state for External Robots: 'list-providers' | 'list-instances'
  const [viewLevel, setViewLevel] = useState<'providers' | 'instances'>('providers');
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(null);

  if (!isOpen) return null;

  // Group external robots by provider/extensionId
  const providerGroups = externalRobots.reduce((acc, robot) => {
    const key = robot.extensionId || 'unknown';
    if (!acc[key]) {
      acc[key] = {
        name: robot.provider || t('popover.unknown'),
        robots: []
      };
    }
    acc[key].robots.push(robot);
    return acc;
  }, {} as Record<string, { name: string, robots: Robot[] }>);

  const handleProviderClick = (extensionId: string) => {
    setSelectedProviderId(extensionId);
    setViewLevel('instances');
  };

  const handleBackToProviders = () => {
    setViewLevel('providers');
    setSelectedProviderId(null);
  };

  const renderExternalContent = () => {
    // If no external robots exist
    if (externalRobots.length === 0) {
      return (
        <div className="text-center py-6">
          <AlertCircle className="mx-auto text-gray-300 mb-2" size={32} />
          <p className="text-xs text-gray-500 mb-3">{t('popover.noExternalBot')}</p>
          <button 
            onClick={() => {
              onNavigateToExtensions();
              onClose();
            }}
            className="text-xs text-blue-600 border border-blue-200 bg-blue-50 px-3 py-1.5 rounded hover:bg-blue-100 flex items-center mx-auto"
          >
            <PlusCircle size={12} className="mr-1" />
            {t('popover.goToExtCreate')}
          </button>
        </div>
      );
    }

    // View Level 1: List Providers
    if (viewLevel === 'providers') {
      return (
        <div className="space-y-1">
          {Object.entries(providerGroups).map(([extId, group]: [string, { name: string, robots: Robot[] }]) => (
            <button
              key={extId}
              onClick={() => handleProviderClick(extId)}
              className="w-full text-left px-3 py-2 rounded-md flex items-center justify-between text-sm hover:bg-gray-50 text-gray-700 group"
            >
              <div className="flex items-center">
                <Server size={16} className="mr-2 text-gray-400 group-hover:text-blue-500" />
                <span>{group.name}</span>
                <span className="ml-2 text-xs text-gray-400 bg-gray-100 px-1.5 rounded-full">{group.robots.length}</span>
              </div>
              <ChevronRight size={14} className="text-gray-300" />
            </button>
          ))}
        </div>
      );
    }

    // View Level 2: List Instances
    if (viewLevel === 'instances' && selectedProviderId) {
      const group = providerGroups[selectedProviderId];
      return (
        <div>
          <button 
            onClick={handleBackToProviders}
            className="flex items-center text-xs text-gray-500 hover:text-blue-600 mb-2 px-1"
          >
            <ChevronLeft size={12} className="mr-1" />
            {t('popover.backToPrevious')}
          </button>
          <div className="space-y-1">
            {group.robots.map(robot => (
              <button
                key={robot.id}
                onClick={() => {
                  onSelectRobot(robot.id);
                  onSelectType('external');
                }}
                className={`w-full text-left px-3 py-2 rounded-md flex items-center justify-between text-sm ${selectedRobotId === robot.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-700'}`}
              >
                <div className="flex items-center">
                  <div className={`w-1.5 h-1.5 rounded-full mr-2 ${selectedRobotId === robot.id ? 'bg-blue-600' : 'bg-gray-300'}`}></div>
                  <span>{robot.name}</span>
                </div>
                {selectedRobotId === robot.id && <Check size={14} />}
              </button>
            ))}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      className="w-80 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-left-2 duration-200"
      onMouseLeave={onClose}
    >
      {/* Header with Enable Switch */}
      <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
        <span className="font-semibold text-gray-700">{t('popover.robotStatus')}</span>
        
        {/* New Switch Style */}
        <div className="bg-gray-200 p-0.5 rounded-lg flex items-center">
           <button 
             onClick={() => onToggleEnabled(true)}
             className={`px-3 py-1 text-xs rounded-md transition-all shadow-sm ${isEnabled ? 'bg-white text-green-600 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
           >
             {t('popover.enable')}
           </button>
           <button 
             onClick={() => onToggleEnabled(false)}
             className={`px-3 py-1 text-xs rounded-md transition-all shadow-sm ${!isEnabled ? 'bg-white text-red-500 font-medium' : 'text-gray-500 hover:text-gray-700'}`}
           >
             {t('popover.disable')}
           </button>
        </div>
      </div>

      {isEnabled ? (
        <div className="p-4">
          <div className="flex space-x-4 border-b border-gray-100 pb-2 mb-3">
            <button
              onClick={() => {
                onSelectType('internal');
                // Reset external navigation if switching tabs
                setViewLevel('providers');
              }}
              className={`text-sm pb-1 font-medium transition-colors ${selectedType === 'internal' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t('popover.deskSmartBot')}
            </button>
            <button
              onClick={() => onSelectType('external')}
              className={`text-sm pb-1 font-medium transition-colors ${selectedType === 'external' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t('popover.thirdPartyBot')}
            </button>
          </div>

          <div className="min-h-[160px] max-h-60 overflow-y-auto">
            {selectedType === 'internal' ? (
              <div className="space-y-1">
                {INTERNAL_ROBOTS.map(robot => (
                  <button
                    key={robot.id}
                    onClick={() => {
                      onSelectRobot(robot.id);
                      onSelectType('internal');
                    }}
                    className={`w-full text-left px-3 py-2 rounded-md flex items-center justify-between text-sm ${selectedRobotId === robot.id ? 'bg-blue-50 text-blue-700' : 'hover:bg-gray-50 text-gray-700'}`}
                  >
                    <div className="flex items-center">
                      <Bot size={16} className="mr-2" />
                      {robot.name}
                    </div>
                    {selectedRobotId === robot.id && <Check size={14} />}
                  </button>
                ))}
              </div>
            ) : (
              renderExternalContent()
            )}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-gray-400">
          <Power size={48} className="mx-auto mb-3 opacity-20" />
          <p className="text-sm">{t('popover.robotDisabled')}</p>
          <p className="text-xs mt-1 text-gray-400">{t('popover.enableToConfig')}</p>
        </div>
      )}
    </div>
  );
};