import React from 'react';
import { LayoutDashboard, ShoppingCart, Package, History, Store } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView }) => {
  const menuItems = [
    { id: ViewState.DASHBOARD, label: 'داشبورد', icon: LayoutDashboard },
    { id: ViewState.POS, label: 'صندوق فروش', icon: ShoppingCart },
    { id: ViewState.INVENTORY, label: 'انبار و کالا', icon: Package },
    { id: ViewState.HISTORY, label: 'سوابق فروش', icon: History },
  ];

  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col h-screen fixed right-0 top-0 shadow-xl z-20">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="bg-emerald-500 p-2 rounded-lg">
          <Store size={24} className="text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg">بقالی حسن آقا</h1>
          <span className="text-xs text-slate-400">و پسران (شعبه مرکزی)</span>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-lg p-3">
          <p className="text-xs text-slate-400 mb-1">وضعیت سیستم</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            <span className="text-xs text-green-400">آنلاین و آماده</span>
          </div>
        </div>
      </div>
    </div>
  );
};