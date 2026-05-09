'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Sidebar() {
  const { users, groups, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser } = useChat();

  const allChats = [
    ...groups,
    ...users
  ];

  const filteredChats = allChats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <h1 className="text-xl font-bold">Sohbetler</h1>
        <div className="flex gap-6 text-wa-gray">
          <MessageSquare size={20} className="cursor-pointer" title="Yeni Sohbet" />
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
        {filteredChats.map((chat) => {
          const isGroup = 'isGroup' in chat;
          const chatMessages = messages.filter(
            (m) => isGroup ? m.receiverId === chat.id : (m.senderId === chat.id || m.receiverId === chat.id)
          );
          const lastMessage = chatMessages[chatMessages.length - 1];

          return (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50 ${
                activeChat?.id === chat.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl">
                {chat.avatar}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium truncate">{chat.name}</span>
                  {lastMessage && (
                    <span className="text-xs text-wa-gray ml-2 shrink-0">
                      {format(lastMessage.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                  )}
                </div>
                <div className="text-sm text-wa-gray truncate flex items-center gap-1">
                  {lastMessage ? (
                    <>
                      {lastMessage.senderId === currentUser?.id && !lastMessage.deleted && (
                        <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                          {lastMessage.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                      {isGroup && lastMessage.senderId !== currentUser?.id && !lastMessage.deleted && (
                         <span className="font-medium">{users.find(u => u.id === lastMessage.senderId)?.name.split(' ')[0]}: </span>
                      )}
                      <span className={lastMessage.deleted ? 'italic text-wa-gray/70' : ''}>
                        {lastMessage.text}
                      </span>
                    </>
                  ) : (
                    'Mesaj yok'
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
