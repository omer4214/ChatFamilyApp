'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, MessageSquareText, CircleDashed, Users2, MessageSquareQuote, Settings } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

interface SidebarProps {
    onShowSettings?: () => void;
}

export default function Sidebar({ onShowSettings }: SidebarProps) {
  const { chats, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser } = useChat();

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full bg-white">
      {/* Left Navigation Bar (WhatsApp style) */}
      <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 gap-6 shrink-0">
        <div className="flex flex-col items-center gap-6 text-wa-gray flex-1">
          <div className="w-10 h-10 bg-wa-bg rounded-full flex items-center justify-center text-xl cursor-pointer" onClick={onShowSettings}>
            {currentUser?.avatar || '👤'}
          </div>
          <MessageSquareText size={24} className="cursor-pointer text-black" />
          <CircleDashed size={24} className="cursor-pointer" />
          <Users2 size={24} className="cursor-pointer" />
          <MessageSquareQuote size={24} className="cursor-pointer" />
        </div>
        <div className="flex flex-col items-center gap-6 text-wa-gray mb-4">
           <Settings size={24} className="cursor-pointer" onClick={onShowSettings} />
        </div>
      </div>

      {/* Chat List Sidebar */}
      <div className="w-[350px] flex flex-col h-full">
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
          {filteredChats.map((chat) => {
            const chatMessages = messages.filter((m) => m.chatId === chat.id);
            const lastMessage = chatMessages[chatMessages.length - 1];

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
                  {chat.isGroup && (
                     <div className="absolute -bottom-1 -right-1 bg-wa-green w-4 h-4 rounded-full border-2 border-white"></div>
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
                  <div className="text-sm text-wa-gray truncate flex items-center justify-between gap-1">
                    <div className="truncate flex items-center gap-1 flex-1">
                        {lastMessage ? (
                        <>
                            {lastMessage.senderId === currentUser?.id && (
                            <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                                {lastMessage.status === 'read' ? '✓✓' : '✓'}
                            </span>
                            )}
                            {chat.isGroup && lastMessage.senderId !== currentUser?.id && (
                                <span className="font-medium">{lastMessage.senderName}: </span>
                            )}
                            <span className="truncate">{lastMessage.text}</span>
                        </>
                        ) : (
                        'Mesaj yok'
                        )}
                    </div>
                    {chat.unreadCount > 0 && (
                        <span className="bg-wa-green text-white text-[11px] rounded-full min-w-[20px] h-5 flex items-center justify-center px-1 font-bold shrink-0">
                            {chat.unreadCount}
                        </span>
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
