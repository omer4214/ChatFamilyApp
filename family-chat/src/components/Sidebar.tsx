'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Sidebar() {
  const { chats, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser, users } = useChat();

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <div className="w-10 h-10 bg-wa-bg rounded-full flex items-center justify-center text-xl cursor-pointer">
          {currentUser?.avatar || '👤'}
        </div>
        <div className="flex gap-6 text-wa-gray">
          <MessageSquare size={20} className="cursor-pointer" title="Yeni Sohbet" />
          <MoreVertical size={20} className="cursor-pointer" title="Menü" />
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
          const chatMessages = messages.filter((m) => m.chatId === chat.id);
          const lastMessage = chatMessages[chatMessages.length - 1];
          const sender = users.find(u => u.id === lastMessage?.senderId);

          return (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50 ${
                activeChat?.id === chat.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl relative">
                {chat.avatar}
                {chat.type === 'private' && (
                   <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                     users.find(u => u.id === chat.id)?.online ? 'bg-green-500' : 'bg-gray-400'
                   }`}></div>
                )}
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
                      {lastMessage.senderId === currentUser?.id && (
                        <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                          {lastMessage.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                      {chat.type === 'group' && lastMessage.senderId !== currentUser?.id && (
                        <span className="font-medium text-gray-600 mr-1">{sender?.name.split(' ')[0]}:</span>
                      )}
                      <span className={lastMessage.deleted ? 'italic text-gray-400' : ''}>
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
