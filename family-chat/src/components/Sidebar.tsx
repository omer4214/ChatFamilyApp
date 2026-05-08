'use client';

import React, { useState } from 'react';
import { Search, MoreVertical, MessageSquare, Filter, MessageCircle, Settings, Users, CircleDot, Archive, LogOut } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Sidebar() {
  const { users, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser, setCurrentUser } = useChat();
  const [showSettings, setShowSettings] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[30%] min-w-[450px] border-r border-wa-border flex h-full bg-white">
      {/* Icon Tray (WhatsApp style) */}
      <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 justify-between shrink-0">
        <div className="flex flex-col gap-6 text-wa-gray">
          <div className="p-2 bg-wa-border/30 rounded-full text-black">
            <MessageCircle size={24} className="cursor-pointer" />
          </div>
          <CircleDot size={24} className="cursor-pointer hover:bg-wa-border/30 p-1 rounded-full" />
          <Users size={24} className="cursor-pointer hover:bg-wa-border/30 p-1 rounded-full" />
          <Archive size={24} className="cursor-pointer hover:bg-wa-border/30 p-1 rounded-full" />
        </div>
        <div className="flex flex-col gap-6 text-wa-gray relative">
          {showSettings && (
            <div className="absolute bottom-16 left-2 bg-white shadow-xl rounded-lg py-2 w-48 border border-wa-border z-50">
               <div
                className="flex items-center gap-3 px-4 py-3 hover:bg-wa-bg cursor-pointer text-red-500"
                onClick={handleLogout}
               >
                 <LogOut size={18} />
                 <span>Çıkış Yap</span>
               </div>
            </div>
          )}
          <Settings
            size={24}
            className="cursor-pointer hover:bg-wa-border/30 p-1 rounded-full"
            onClick={() => setShowSettings(!showSettings)}
          />
          <div className="w-8 h-8 bg-wa-bg rounded-full flex items-center justify-center text-sm cursor-pointer">
            {currentUser?.avatar || '👤'}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-[60px] bg-white flex items-center justify-between px-4 shrink-0">
          <h1 className="text-xl font-bold">Sohbetler</h1>
          <div className="flex gap-4 text-wa-gray">
            <MessageSquare size={20} className="cursor-pointer" />
            <MoreVertical size={20} className="cursor-pointer" />
          </div>
        </div>

        {/* Search and Filter */}
      <div className="p-2 shrink-0 flex items-center gap-2">
        <div className="bg-wa-bg flex-1 flex items-center px-3 py-1.5 rounded-lg">
          <Search size={18} className="text-wa-gray mr-4" />
          <input
            type="text"
            placeholder="Ara veya yeni sohbet başlat"
            className="bg-transparent outline-none text-sm w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Filter size={20} className="text-wa-gray cursor-pointer" />
      </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
        {filteredUsers.map((user) => {
          const userMessages = messages.filter(
            (m) => (m.senderId === user.id && m.receiverId === currentUser?.id) ||
                   (m.senderId === currentUser?.id && m.receiverId === user.id) ||
                   (user.isGroup && m.receiverId === user.id)
          );
          const lastMessage = userMessages[userMessages.length - 1];

          // Determine sender name for group chat last message
          let lastMessageSender = '';
          if (user.isGroup && lastMessage && lastMessage.senderId !== currentUser?.id) {
            const sender = users.find(u => u.id === lastMessage.senderId);
            lastMessageSender = sender ? `${sender.name.split(' ')[0]}: ` : '';
          }

          return (
            <div
              key={user.id}
              onClick={() => setActiveChat(user)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30 transition-colors ${
                activeChat?.id === user.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-2xl ${user.isGroup ? 'bg-wa-teal text-white' : 'bg-gray-200'}`}>
                {user.avatar}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium truncate text-[16px]">{user.name}</span>
                  {lastMessage && (
                    <span className={`text-[12px] ml-2 shrink-0 ${activeChat?.id === user.id ? 'text-wa-teal' : 'text-wa-gray'}`}>
                      {format(lastMessage.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                  )}
                </div>
                <div className="text-[14px] text-wa-gray truncate flex items-center gap-1 mt-0.5">
                  {lastMessage ? (
                    <>
                      {lastMessage.senderId === currentUser?.id && !lastMessage.isDeleted && (
                        <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                          {lastMessage.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                      <span className="truncate">
                        {lastMessageSender}
                        {lastMessage.isDeleted ? <i className="text-gray-400 italic text-[13px]">Bu mesaj silindi</i> : lastMessage.text}
                      </span>
                    </>
                  ) : (
                    'Sohbet başlat'
                  )}
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    </div>
  );
}
