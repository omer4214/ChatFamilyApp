'use client';

import React from 'react';
import { MessageSquare, CircleDashed, UserCircle } from 'lucide-react';
import { useChat, ViewType } from '@/context/ChatContext';

export default function NavigationTray() {
  const { view, setView } = useChat();

  const navItems: { id: ViewType; icon: React.ReactNode; label: string }[] = [
    { id: 'chats', icon: <MessageSquare size={20} />, label: 'Sohbetler' },
    { id: 'status', icon: <CircleDashed size={20} />, label: 'Durum' },
    { id: 'profile', icon: <UserCircle size={20} />, label: 'Profil' },
  ];

  return (
    <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 gap-4 shrink-0">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id)}
          className={`p-3 rounded-full transition-colors relative group ${
            view === item.id ? 'bg-wa-border/50 text-wa-teal' : 'text-wa-gray hover:bg-wa-border/30'
          }`}
          title={item.label}
        >
          {item.icon}
          <span className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap">
            {item.label}
          </span>
        </button>
      ))}
    </div>
  );
}
