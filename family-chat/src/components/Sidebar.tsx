'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import StatusView from './StatusView';
import ProfileView from './ProfileView';

export default function Sidebar() {
  const {
    users,
    activeChat,
    setActiveChat,
    messages,
    searchQuery,
    setSearchQuery,
    currentUser,
    view,
    setView
  } = useChat();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (view === 'status') {
    return (
      <div className="w-full md:w-[30%] md:min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white z-20">
        <StatusView />
      </div>
    );
  }

  if (view === 'profile') {
    return (
      <div className="w-full md:w-[30%] md:min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white z-20">
        <ProfileView />
      </div>
    );
  }

  return (
    <div className={`w-full md:w-[30%] md:min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white ${activeChat ? 'hidden md:flex' : 'flex'}`}>
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <button
          className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl cursor-pointer overflow-hidden border border-wa-border"
          onClick={() => setView('profile')}
        >
          {currentUser?.avatar || '👤'}
        </button>
        <div className="flex gap-4 md:gap-6 text-wa-gray items-center">
          <button onClick={() => setView('status')} className="hover:text-wa-teal transition-colors" aria-label="Durum">
            <CircleDashed size={20} />
          </button>
          <button className="hover:text-wa-teal transition-colors" aria-label="Yeni Sohbet">
            <MessageSquare size={20} />
          </button>
          <button className="hover:text-wa-teal transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="p-2 shrink-0 flex items-center gap-2">
        <div className="bg-wa-bg flex-1 flex items-center px-3 py-1.5 rounded-lg border border-transparent focus-within:bg-white focus-within:border-wa-border transition-all">
          <Search size={18} className="text-wa-gray mr-4" />
          <input
            type="text"
            placeholder="Ara veya yeni sohbet başlat"
            className="bg-transparent outline-none text-sm w-full"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <button className="p-1 hover:bg-wa-bg rounded-full transition-colors">
          <Filter size={20} className="text-wa-gray cursor-pointer" />
        </button>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredUsers.map((user) => {
          const userMessages = messages.filter(
            (m) => user.isGroup ? m.receiverId === user.id : (m.senderId === user.id || m.receiverId === user.id)
          );
          const lastMessage = userMessages[userMessages.length - 1];

          return (
            <div
              key={user.id}
              onClick={() => setActiveChat(user)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50 transition-colors ${
                activeChat?.id === user.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl border border-wa-border/30">
                {user.avatar}
              </div>
              <div className="ml-4 flex-1 overflow-hidden">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium truncate">{user.name}</span>
                  {lastMessage && (
                    <span className="text-[12px] text-wa-gray ml-2 shrink-0">
                      {format(lastMessage.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                  )}
                </div>
                <div className="text-[13px] text-wa-gray truncate flex items-center gap-1">
                  {lastMessage ? (
                    <>
                      {lastMessage.senderId === currentUser?.id && !lastMessage.deleted && (
                        <span className={`text-[14px] ${lastMessage.status === 'read' ? 'text-blue-400' : ''}`}>
                          {lastMessage.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                      {lastMessage.image && !lastMessage.deleted && (
                        <span className="italic flex items-center gap-1">🖼️ Fotoğraf</span>
                      )}
                      <span className={lastMessage.deleted ? 'italic text-wa-gray/60' : ''}>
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
