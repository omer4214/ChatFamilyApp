'use client';

import React from 'react';
import { MessageSquare, CircleDashed, Users2, Settings, LogOut, MessageSquarePlus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function NavTray() {
  const { currentUser, setCurrentUser } = useChat();

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  return (
    <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 justify-between shrink-0">
      <div className="flex flex-col gap-6 items-center w-full">
        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm mb-2 cursor-pointer">
          {currentUser?.avatar || '👤'}
        </div>
        <div className="text-wa-gray hover:bg-wa-border/30 p-2 rounded-full cursor-pointer transition-colors relative">
          <MessageSquare size={24} />
          <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-wa-green rounded-full border-2 border-wa-sidebar-header"></div>
        </div>
        <CircleDashed size={24} className="text-wa-gray hover:bg-wa-border/30 p-2 box-content rounded-full cursor-pointer transition-colors" />
        <Users2 size={24} className="text-wa-gray hover:bg-wa-border/30 p-2 box-content rounded-full cursor-pointer transition-colors" />
        <MessageSquarePlus size={24} className="text-wa-gray hover:bg-wa-border/30 p-2 box-content rounded-full cursor-pointer transition-colors" />
      </div>

      <div className="flex flex-col gap-4 items-center">
        <Settings size={24} className="text-wa-gray hover:bg-wa-border/30 p-2 box-content rounded-full cursor-pointer transition-colors" />
        <LogOut
          size={24}
          className="text-wa-gray hover:bg-wa-border/30 p-2 box-content rounded-full cursor-pointer transition-colors"
          onClick={handleLogout}
        />
      </div>
    </div>
  );
}
