
import React, { useState, useEffect, useRef } from 'react';
import { Sidebar, ActContent, ScrollSpy, Tooltip, ACTS_DATA } from '../components/api';
import { FiMenu } from 'react-icons/fi';

export default function Api() {
  const [activeId, setActiveId] = useState('overview');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleActClick = (id) => {
    setActiveId(id);
    setIsMobileOpen(false);
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-sans antialiased overflow-hidden">
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        actsData={ACTS_DATA}
        activeId={activeId}
        onActClick={handleActClick}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main content */}
      <main className="flex-1 flex flex-col min-w-0 bg-gray-50/60">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition text-gray-700"
              aria-label="Open menu"
            >
              <FiMenu className="text-xl" />
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 hidden sm:inline">
                {ACTS_DATA[activeId]?.label || 'Overview'}
              </span>
              <span className="text-xs text-gray-400 hidden sm:inline">
                · {activeId === 'overview' ? 'Start here' : `Act ${activeId.replace('act', '')}`}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ScrollSpy activeId={activeId} actsData={ACTS_DATA} />
            <Tooltip text="🎯 Full Stack API Developer">
              <span className="text-lg cursor-default">🚀</span>
            </Tooltip>
          </div>
        </header>

        {/* Scrollable content */}
        <div ref={contentRef} className="flex-1 overflow-y-auto scroll-smooth pb-12">
          <ActContent actData={ACTS_DATA[activeId]} />
        </div>
      </main>
    </div>
  );
}