import React from 'react';
import { View } from '../types';
import HomeIcon from './icons/HomeIcon';
import LinkIcon from './icons/LinkIcon';
import MagicIcon from './icons/MagicIcon';
import ChartIcon from './icons/ChartIcon';
import RobotIcon from './icons/RobotIcon';
import TrendingIcon from './icons/TrendingIcon';
import PlugIcon from './icons/PlugIcon';
import BookOpenIcon from './icons/BookOpenIcon';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { view: View.Dashboard, icon: <HomeIcon />, label: 'Bảng điều khiển' },
    { view: View.LinkManager, icon: <LinkIcon />, label: 'Lõi (Link & Trang)' },
    { view: View.CreativeStudio, icon: <MagicIcon />, label: 'Sáng tạo (Nội dung AI)' },
    { view: View.Analytics, icon: <ChartIcon />, label: 'Phân tích (Dữ liệu)' },
  ];

  const advancedNavItems = [
    { view: View.Automation, icon: <RobotIcon />, label: 'Tự động hóa (Lái tự động)' },
    { view: View.TrendHunter, icon: <TrendingIcon />, label: 'Săn Xu hướng' },
    { view: View.Integrations, icon: <PlugIcon />, label: 'Tích hợp' },
  ];
  
  const helpNavItems = [
      { view: View.UserGuide, icon: <BookOpenIcon />, label: 'Hướng dẫn sử dụng' },
  ];

  return (
    <aside className="w-16 md:w-64 bg-surface flex-shrink-0 flex flex-col">
      <div className="h-20 flex items-center justify-center md:justify-start md:px-6 border-b border-slate-200">
        <div className="bg-primary p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>
        <h1 className="hidden md:block text-xl font-bold ml-3 text-text-primary">AdMaster</h1>
      </div>
      <nav className="flex-1 mt-6">
        <p className="hidden md:block px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">Mô-đun Cốt lõi</p>
        <ul className="mb-6">
          {navItems.map((item) => (
            <li key={item.view} className="px-3 md:px-6 py-1">
              <button
                onClick={() => setCurrentView(item.view)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                  currentView === item.view
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                }`}
              >
                {item.icon}
                <span className="hidden md:block ml-4 font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="hidden md:block px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider">Công cụ Nâng cao</p>
         <ul>
          {advancedNavItems.map((item) => (
            <li key={item.view} className="px-3 md:px-6 py-1">
              <button
                onClick={() => setCurrentView(item.view)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                  currentView === item.view
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                }`}
              >
                {item.icon}
                <span className="hidden md:block ml-4 font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
         <p className="hidden md:block px-6 text-xs font-semibold text-text-secondary uppercase tracking-wider mt-6">Trợ giúp</p>
        <ul>
          {helpNavItems.map((item) => (
            <li key={item.view} className="px-3 md:px-6 py-1">
              <button
                onClick={() => setCurrentView(item.view)}
                className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                  currentView === item.view
                    ? 'bg-primary text-white'
                    : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
                }`}
              >
                {item.icon}
                <span className="hidden md:block ml-4 font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-6 border-t border-slate-200">
          <p className="hidden md:block text-xs text-text-secondary">© 2024 Shopee-Tik AdMaster</p>
      </div>
    </aside>
  );
};

export default Sidebar;