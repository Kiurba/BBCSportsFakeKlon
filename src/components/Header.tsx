import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Clock, CheckCircle } from 'lucide-react';

interface HeaderProps {
  onSearch: (query: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  notifications: string[];
  clearNotifications: () => void;
}

export default function Header({ onSearch, activeTab, setActiveTab, notifications, clearNotifications }: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [clock, setClock] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const navItems = ['Scores', 'Schedule', 'News', 'Video', 'Teams', 'Groups'];

  return (
    <nav className="flex justify-between items-center px-6 md:px-12 h-20 w-full sticky top-0 z-40 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-outline-variant/30">
      <div className="flex items-center gap-8">
        <div 
          onClick={() => { setActiveTab('Scores'); onSearch(''); setSearchQuery(''); }}
          className="flex flex-col cursor-pointer select-none"
        >
          <span className="font-headline text-2xl font-black text-on-surface uppercase tracking-tighter leading-none">
            BBC SPORT
          </span>
          <span className="font-sans text-[10px] font-bold tracking-widest text-[#ffd230] uppercase mt-0.5">
            World Cup Hub
          </span>
        </div>
        
        <div className="hidden lg:flex gap-6 items-center">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`font-headline text-sm uppercase tracking-wider transition-all duration-200 cursor-pointer pb-1 ${
                activeTab === item
                  ? 'text-primary-container font-black border-b-2 border-primary-container'
                  : 'text-on-surface-variant font-medium hover:text-on-surface'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Live Clock */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-surface-container-low rounded-full border border-outline-variant/20 text-xs text-on-surface-variant font-mono">
          <Clock className="w-3.5 h-3.5 text-[#ffd230]" />
          <span>{clock} UTC</span>
        </div>

        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <input
                type="text"
                placeholder="Search news, teams..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  onSearch(e.target.value);
                }}
                className="bg-surface-container-high text-on-surface border border-outline-variant/40 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-primary-container w-40 md:w-56 transition-all"
                autoFocus
                onBlur={() => {
                  if (searchQuery === '') setSearchOpen(false);
                }}
              />
            </form>
          ) : (
            <button 
              onClick={() => setSearchOpen(true)}
              className="p-2 hover:bg-surface-container-highest transition-colors duration-200 rounded-full text-on-surface-variant hover:text-on-surface cursor-pointer"
              title="Search"
            >
              <Search className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setNotifOpen(!notifOpen)}
            className="p-2 hover:bg-surface-container-highest transition-colors duration-200 rounded-full text-on-surface-variant hover:text-on-surface relative cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {notifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full live-pulse"></span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-surface-container-high rounded-xl border border-outline-variant/30 shadow-2xl overflow-hidden z-50">
              <div className="p-4 bg-surface-container-highest border-b border-outline-variant/30 flex justify-between items-center">
                <span className="font-headline text-sm font-bold">Alert Feed</span>
                {notifications.length > 0 && (
                  <button 
                    onClick={clearNotifications}
                    className="text-xs text-primary-container hover:underline font-semibold"
                  >
                    Clear all
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto custom-scrollbar p-2 space-y-1.5">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs text-on-surface-variant">
                    No new alerts or score updates.
                  </div>
                ) : (
                  notifications.map((notif, index) => (
                    <div key={index} className="p-3 bg-surface-container rounded-lg text-xs flex gap-2.5 items-start">
                      <span className="w-2 h-2 bg-primary-container rounded-full mt-1.5 flex-shrink-0"></span>
                      <p className="leading-relaxed text-on-surface-variant">{notif}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <button 
          className="p-2 hover:bg-surface-container-highest transition-colors duration-200 rounded-full text-on-surface-variant hover:text-on-surface cursor-pointer"
          title="Account Profile"
        >
          <User className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
}
