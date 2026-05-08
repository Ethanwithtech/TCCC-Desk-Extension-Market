import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  LayoutGrid, 
  Zap, 
  Bot, 
  Smartphone, 
  Settings, 
  Users, 
  BarChart2,
  ChevronDown,
  ChevronRight,
  Plus,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-react';
import { MenuItem, Robot } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  collapsed?: boolean;
  setCollapsed?: (collapsed: boolean) => void;
  robots?: Robot[];
  onCreateRobot?: (type: 'internal' | 'external') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentPath, 
  onNavigate,
  collapsed = false,
  setCollapsed,
  robots = [],
  onCreateRobot
}) => {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['smart-robot', 'settings', 'data']);
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{top: number, left: number} | null>(null);
  const { t } = useLanguage();
  
  // Hover state for auto-expand when collapsed
  const [isHovered, setIsHovered] = useState(false);
  
  const createMenuRef = useRef<HTMLDivElement>(null);

  // Effective state: expanded if NOT collapsed OR if hovered while collapsed
  const isExpandedView = !collapsed || isHovered;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        createMenuRef.current && 
        !createMenuRef.current.contains(event.target as Node)
      ) {
        setShowCreateMenu(false);
      }
    };
    
    const handleScroll = () => {
       if (showCreateMenu) setShowCreateMenu(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll, true); 

    return () => {
       document.removeEventListener('mousedown', handleClickOutside);
       window.removeEventListener('scroll', handleScroll, true);
    };
  }, [showCreateMenu]);

  const toggleExpand = (id: string) => {
    // Can always toggle, but visual effect depends on view width
    setExpandedMenus(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const singleRobotMode = robots.length === 1;
  const singleRobot = singleRobotMode ? robots[0] : null;

  // Dynamic Menu Generation
  const getSmartRobotChildren = (): MenuItem[] | undefined => {
    // Only show children in Sidebar if we are in Single Robot Mode
    if (singleRobotMode && singleRobot) {
      return [
        { id: 'bot-basic', label: t('tab.basic'), path: `/robots/detail/${singleRobot.id}/basic` },
        { id: 'bot-faq', label: t('tab.faq'), path: `/robots/detail/${singleRobot.id}/faq` },
        { id: 'bot-doc', label: t('tab.doc'), path: `/robots/detail/${singleRobot.id}/doc` },
        { id: 'bot-task', label: t('tab.task'), path: `/robots/detail/${singleRobot.id}/task` },
        { id: 'bot-opt', label: t('tab.opt'), path: `/robots/detail/${singleRobot.id}/opt` },
        { id: 'bot-history', label: t('tab.history'), path: `/robots/detail/${singleRobot.id}/history` },
      ];
    }
    return undefined; 
  };

  const smartRobotChildren = getSmartRobotChildren();
  // If single robot mode, path is undefined (expand children). If multi mode, path is /robots list.
  const smartRobotPath = singleRobotMode ? undefined : '/robots';

  const menuStructure: MenuItem[] = [
    {
      id: 'quick-start',
      label: t('sidebar.quickStart'),
      icon: Zap,
      path: '/quick-start',
      separatorAbove: true 
    },
    {
      id: 'extension-center',
      label: t('sidebar.extensionCenter'),
      icon: LayoutGrid,
      path: '/extensions'
    },
    {
      id: 'smart-robot',
      label: t('sidebar.smartRobot'),
      icon: Bot,
      path: smartRobotPath, 
      children: smartRobotChildren
    },
    {
      id: 'user-config',
      label: t('sidebar.userConfig'),
      icon: Smartphone,
      path: '/user-config',
    },
    {
      id: 'settings',
      label: t('sidebar.settings'),
      icon: Settings,
      separatorAbove: true,
      children: [
        { id: 'chat-settings', label: t('sidebar.chatSettings'), path: '/settings/chat' },
        { id: 'developer-settings', label: t('sidebar.devSettings'), path: '/settings/dev' },
      ]
    },
    {
      id: 'team',
      label: t('sidebar.teamManagement'),
      icon: Users,
      children: [
        { id: 'bot-basic', label: t('sidebar.members'), path: '/team/members' },
        { id: 'bot-faq', label: t('sidebar.groups'), path: '/team/groups' },
      ]
    },
    {
      id: 'data',
      label: t('sidebar.dataDashboard'),
      icon: BarChart2,
      children: [
        { id: 'monitor', label: t('sidebar.realTimeMonitor'), path: '/data/monitor' },
        { id: 'analysis', label: t('sidebar.dataAnalysis'), path: '/data/analysis' },
        { id: 'chat-history', label: t('sidebar.chatHistory'), path: '/data/history' },
      ]
    }
  ];

  const handlePlusClick = (e: React.MouseEvent, trigger: HTMLButtonElement) => {
    e.stopPropagation();
    const rect = trigger.getBoundingClientRect();
    setMenuPosition({ top: rect.top, left: rect.right + 10 });
    setShowCreateMenu(prev => !prev);
  };

  const renderMenuItem = (item: MenuItem) => {
    const isChildActive = item.children && item.children.some(c => c.path === currentPath);
    const isActive = (item.path && currentPath === item.path) || isChildActive;
    const isSmartRobotItem = item.id === 'smart-robot';

    return (
      <div key={item.id} className="relative">
        {item.separatorAbove && isExpandedView && <div className="h-px bg-gray-200 mx-4 my-3" />}
        
        <div className={`px-3 mb-1 ${!isExpandedView ? 'flex justify-center' : ''}`}>
          <div 
            className={`
              group flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors relative
              ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}
              ${!isExpandedView ? 'justify-center w-10 h-10 px-0' : 'justify-between'}
            `}
            onClick={() => {
              if (item.children && item.children.length > 0) {
                 toggleExpand(item.id);
              } else if (item.path) {
                onNavigate(item.path);
              }
            }}
            title={!isExpandedView ? item.label : undefined}
          >
            <div className="flex items-center whitespace-nowrap overflow-hidden">
              {item.icon && <item.icon size={18} className={!isExpandedView ? '' : "mr-3 flex-shrink-0"} />}
              {isExpandedView && <span className="text-sm font-medium">{item.label}</span>}
            </div>
            
            {isExpandedView && (
              <div className="flex items-center">
                {isSmartRobotItem && (
                  <div className="relative mr-2 flex items-center" onClick={(e) => e.stopPropagation()}>
                    <button 
                      className={`p-1 hover:bg-blue-200 rounded transition-colors ${showCreateMenu ? 'text-blue-700 bg-blue-100' : 'text-gray-400 hover:text-blue-700'}`}
                      onClick={(e) => handlePlusClick(e, e.currentTarget)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                )}

                {item.children && item.children.length > 0 && (
                  <div className="text-gray-400">
                    {expandedMenus.includes(item.id) ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {isExpandedView && item.children && item.children.length > 0 && expandedMenus.includes(item.id) && (
          <div className="mb-2 transition-all">
            {item.children.map((subItem) => (
              <div 
                key={subItem.id + subItem.path}
                className={`
                  pl-12 pr-4 py-2 cursor-pointer text-sm flex items-center justify-between group
                  ${currentPath === subItem.path ? 'text-blue-600 font-medium bg-blue-50/50 border-r-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}
                `}
                onClick={() => onNavigate(subItem.path || '')}
              >
                <div className="flex items-center whitespace-nowrap overflow-hidden">
                  <span className={`w-1.5 h-1.5 rounded-full mr-2 flex-shrink-0 transition-all ${currentPath === subItem.path ? 'bg-blue-600 scale-125' : 'bg-gray-300 group-hover:bg-gray-400'}`}></span>
                  {subItem.label}
                </div>
                {/* Pro Badge */}
                {(subItem.id === 'bot-doc' || subItem.id === 'bot-task') && (
                   <span className="text-[10px] bg-orange-50 text-orange-500 px-1 rounded border border-orange-100 ml-2">PRO</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div 
      onMouseEnter={() => collapsed && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 pt-16 overflow-visible z-30 font-sans transition-all duration-300 shadow-sm
        ${isExpandedView ? 'w-64 shadow-xl' : 'w-16'}
      `}
    >
      {/* Collapse Toggle Button */}
      {setCollapsed && (
        <div className="absolute top-20 -right-3 z-50">
           <button 
             onClick={() => setCollapsed(!collapsed)}
             className="w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-blue-600 shadow-sm transition-colors"
           >
             {collapsed ? <ChevronsRight size={14} /> : <ChevronsLeft size={14} />}
           </button>
        </div>
      )}

      <div className="flex-1 py-4 overflow-y-auto custom-scrollbar">
        
        {/* Top Section: Workbench Messages */}
        <div className={`px-3 mb-1 ${!isExpandedView ? 'flex justify-center' : ''}`}>
          <div 
            className={`
              group flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors
              ${currentPath === '/workbench' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}
              ${!isExpandedView ? 'justify-center w-10 h-10 px-0' : 'justify-between'}
            `}
            onClick={() => onNavigate('/workbench')}
            title={!isExpandedView ? t('sidebar.workbenchMessages') : undefined}
          >
            <div className="flex items-center whitespace-nowrap overflow-hidden">
              <MessageSquare size={18} className={!isExpandedView ? '' : "mr-3 flex-shrink-0"} />
              {isExpandedView && <span className="text-sm font-medium">{t('sidebar.workbenchMessages')}</span>}
            </div>
          </div>
        </div>

        {/* Go to Workbench Button */}
        <div className={`my-2 ${!isExpandedView ? 'px-2' : 'px-6'}`}>
          <button 
            className={`
              w-full py-2 rounded-full border border-blue-600 text-blue-600 text-sm font-medium hover:bg-blue-50 transition-colors flex items-center justify-center
              ${!isExpandedView ? 'h-10 px-0 border-0' : 'px-4'}
            `}
            onClick={() => console.log('Go to Workbench')}
            title={!isExpandedView ? t('sidebar.goToWorkbench') : undefined}
          >
            {!isExpandedView ? <Zap size={18} /> : t('sidebar.goToWorkbench')}
          </button>
        </div>

        {/* Workbench Settings */}
        <div className={`px-3 mb-1 ${!isExpandedView ? 'flex justify-center' : ''}`}>
          <div 
            className={`
              group flex items-center px-3 py-2 rounded-md cursor-pointer transition-colors
              ${currentPath === '/workbench-settings' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}
              ${!isExpandedView ? 'justify-center w-10 h-10 px-0' : 'justify-between'}
            `}
            onClick={() => onNavigate('/workbench-settings')}
            title={!isExpandedView ? t('sidebar.workbenchSettings') : undefined}
          >
            <div className="flex items-center whitespace-nowrap overflow-hidden">
              <Settings size={18} className={!isExpandedView ? '' : "mr-3 flex-shrink-0"} />
              {isExpandedView && <span className="text-sm font-medium">{t('sidebar.workbenchSettings')}</span>}
            </div>
          </div>
        </div>

        {/* Dynamic Menu Items */}
        {menuStructure.map(renderMenuItem)}

      </div>

      {/* Render Popover Portal-like (Fixed positioning) */}
      {showCreateMenu && menuPosition && (
        <div 
          ref={createMenuRef}
          className="fixed bg-white rounded-lg shadow-xl border border-gray-100 z-[9999] overflow-hidden animate-in fade-in zoom-in-95 duration-100 w-48"
          style={{ top: menuPosition.top, left: menuPosition.left }}
        >
            <button 
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors border-b border-gray-50 flex items-center"
              onClick={() => {
                onCreateRobot?.('internal');
                setShowCreateMenu(false);
              }}
            >
              <Bot size={14} className="mr-2" />
              {t('sidebar.createDeskRobot')}
            </button>
            <button 
              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors flex items-center"
              onClick={() => {
                onCreateRobot?.('external');
                setShowCreateMenu(false);
              }}
            >
              <LayoutGrid size={14} className="mr-2" />
              {t('sidebar.createThirdParty')}
            </button>
        </div>
      )}
    </div>
  );
};