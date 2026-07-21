import React from 'react';
import { Tooltip } from './Tooltip';
import { FiX } from 'react-icons/fi';
import { SiReact, SiTailwindcss, SiJavascript } from 'react-icons/si';

const SidebarItem = ({ act, isActive, onClick }) => {
  const Icon = act.icon;
  return (
    <Tooltip text={act.id === 'overview' ? '📊 Overview' : act.label}>
      <button
        onClick={() => onClick(act.id)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative ${
          isActive
            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
            : 'text-gray-600 hover:bg-gray-100'
        }`}
      >
        <span
          className={`text-lg ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-blue-600'}`}
        >
          <Icon />
        </span>
        <span className="truncate flex-1 text-left">{act.label}</span>
        {isActive && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full" />
        )}
      </button>
    </Tooltip>
  );
};

export const Sidebar = ({ actsData, activeId, onActClick, isMobileOpen, setIsMobileOpen }) => {
  const actIds = Object.keys(actsData);

  return (
    <aside
      className={`
        fixed lg:relative z-50 h-full w-72 bg-white border-r border-gray-200 shadow-xl lg:shadow-sm
        transition-transform duration-300 ease-in-out flex flex-col
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
      `}
    >
      {/* Sidebar header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="flex items-center gap-2.5">
          <SiReact className="text-2xl" />
          <span className="font-bold text-lg tracking-tight">
            API<span className="font-light">Master</span>
          </span>
        </div>
        <button
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-1 rounded-lg hover:bg-white/20 transition"
        >
          <FiX className="text-xl" />
        </button>
      </div>

      {/* Sidebar nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
        {actIds.map((id) => (
          <SidebarItem
            key={id}
            act={actsData[id]}
            isActive={activeId === id}
            onClick={onActClick}
          />
        ))}
      </nav>

      {/* Sidebar footer */}
      <div className="border-t border-gray-100 px-4 py-3 text-xs text-gray-400 flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          v3.0 · Full Stack API
        </span>
        <span className="flex items-center gap-1">
          <SiTailwindcss className="text-blue-400" />
          <SiJavascript className="text-yellow-500" />
        </span>
      </div>
    </aside>
  );
};

export default Sidebar;