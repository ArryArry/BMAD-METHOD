import React from 'react';
import { Clock, MessageSquare, Code, Settings, Bell, User, FileText, Languages, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'requirement' | 'prd' | 'timeline' | 'negotiation' | 'img2code';
  onTabChange: (tab: 'requirement' | 'prd' | 'timeline' | 'negotiation' | 'img2code') => void;
}

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh');
  };

  const getTitle = () => {
    switch (activeTab) {
      case 'requirement':
        return t('requirement.title');
      case 'prd':
        return t('prd.title');
      case 'timeline':
        return t('timeline.title');
      case 'negotiation':
        return t('negotiation.title');
      case 'img2code':
        return t('imagetocode.title');
      default:
        return '';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
          <span className="font-bold text-lg">BMad Platform</span>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="mb-6">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{t('common.projects')}</h3>
            <div className="space-y-1">
              <button className="w-full text-left px-3 py-2 rounded-md bg-blue-50 text-blue-700 font-medium flex items-center gap-2">
                <FileText size={18} />
                Ecommerce App v2.0
              </button>
              <button className="w-full text-left px-3 py-2 rounded-md text-gray-600 hover:bg-gray-50 flex items-center gap-2">
                <FileText size={18} />
                Admin Dashboard v1.5
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Workflows</h3>
            <nav className="space-y-1">
              <NavItem 
                icon={<Sparkles size={18} />} 
                label={t('layout.requirement')}
                active={activeTab === 'requirement'} 
                onClick={() => onTabChange('requirement')} 
              />
              <NavItem 
                icon={<FileText size={18} />} 
                label={t('layout.prd')}
                active={activeTab === 'prd'} 
                onClick={() => onTabChange('prd')} 
              />
              <NavItem 
                icon={<Clock size={18} />} 
                label={t('layout.timeline')}
                active={activeTab === 'timeline'} 
                onClick={() => onTabChange('timeline')} 
              />
              <NavItem 
                icon={<MessageSquare size={18} />} 
                label={t('layout.negotiation')}
                active={activeTab === 'negotiation'} 
                onClick={() => onTabChange('negotiation')} 
              />
              <NavItem 
                icon={<Code size={18} />} 
                label={t('layout.imagetocode')}
                active={activeTab === 'img2code'} 
                onClick={() => onTabChange('img2code')} 
              />
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
              <User size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">CoCo</p>
              <p className="text-xs text-gray-500 truncate">Product Manager</p>
            </div>
            <Settings size={18} className="text-gray-400 cursor-pointer hover:text-gray-600" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-gray-800">
            {getTitle()}
          </h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors"
              title={i18n.language === 'zh' ? 'Switch to English' : '切换到中文'}
            >
              <Languages size={18} />
              <span className="text-sm font-medium">{i18n.language === 'zh' ? 'EN' : '中文'}</span>
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100">
              <Bell size={20} />
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
              Share
            </button>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto p-6 bg-gray-50">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left px-3 py-2 rounded-md flex items-center gap-2 transition-colors",
        active 
          ? "bg-white text-blue-600 shadow-sm ring-1 ring-gray-200" 
          : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      )}
    >
      <span className={active ? "text-blue-600" : "text-gray-400 group-hover:text-gray-500"}>
        {icon}
      </span>
      <span className="font-medium">{label}</span>
    </button>
  );
}
