'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Sidebar() {
  const { users, groups, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser } = useChat();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allChats = [...filteredGroups, ...filteredUsers];

  return (
    <div className="w-[35%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <div className="w-10 h-10 bg-wa-bg rounded-full flex items-center justify-center text-xl">
          {currentUser?.avatar || '👤'}
        </div>
        <div className="flex gap-6 text-wa-gray">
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
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {allChats.map((chat) => {
          const chatMessages = messages.filter(
            (m) => m.receiverId === chat.id || (m.senderId === chat.id && !('isGroup' in chat))
          );
          const lastMessage = chatMessages[chatMessages.length - 1];

          return (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50 transition-colors ${
                activeChat?.id === chat.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl shadow-sm">
                {chat.avatar}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium truncate text-[#111b21]">{chat.name}</span>
                  {lastMessage && (
                    <span className="text-[12px] text-wa-gray ml-2 shrink-0">
                      {format(lastMessage.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                  )}
                </div>
                <div className="text-[14px] text-wa-gray truncate flex items-center gap-1 mt-0.5">
                  {lastMessage ? (
                    <>
                      {lastMessage.senderId === currentUser?.id && !lastMessage.deleted && (
                        <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                          {lastMessage.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                      <span className={lastMessage.deleted ? 'italic text-wa-gray/70' : ''}>
                        {'isGroup' in chat && lastMessage.senderId !== currentUser?.id && !lastMessage.deleted && (
                          <span className="font-medium mr-1">{users.find(u => u.id === lastMessage.senderId)?.name.split(' ')[0]}:</span>
                        )}
                        {lastMessage.text}
                      </span>
                    </>
                  ) : (
                    'Sohbeti başlatmak için tıklayın'
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
