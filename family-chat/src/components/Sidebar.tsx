'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed, Users } from 'lucide-react';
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


  return (
    <div className={`w-full md:w-[30%] md:min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white ${activeChat ? 'hidden md:flex' : 'flex'}`}>
      {view === 'status' && (
        <div className="absolute inset-0 z-20">
          <StatusView />
        </div>
      )}

      {view === 'profile' && (
        <div className="absolute inset-0 z-20">
          <ProfileView />
        </div>
      )}
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <div
          className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl cursor-pointer overflow-hidden border border-gray-300"
          onClick={() => setView('profile')}
        >
          {currentUser?.avatar || '👤'}
        </div>
        <div className="flex gap-4 md:gap-6 text-wa-gray items-center">
          <span title="Durum">
            <CircleDashed size={20} className="cursor-pointer hover:text-wa-teal" onClick={() => setView('status')} />
          </span>
          <span title="Yeni Sohbet">
            <MessageSquare size={20} className="cursor-pointer hover:text-wa-teal" />
          </span>
          <MoreVertical size={20} className="cursor-pointer hover:text-wa-teal" />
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
            (m) => user.isGroup ? m.receiverId === user.id : (m.senderId === user.id || m.receiverId === user.id)
          );
          const lastMessage = userMessages[userMessages.length - 1];

          return (
            <div
              key={user.id}
              onClick={() => setActiveChat(user)}
              className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50 ${
                activeChat?.id === user.id ? 'bg-wa-bg' : ''
              }`}
            >
              <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl">
                {user.avatar}
              </div>
              <div className="ml-4 flex-1 overflow-hidden text-left">
                <div className="flex justify-between items-baseline">
                  <span className="font-medium truncate">{user.name}</span>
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
                      <span className={lastMessage.deleted ? 'italic text-wa-gray/60' : ''}>
                        {lastMessage.text || (lastMessage.image ? '📷 Fotoğraf' : '')}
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

      {/* Bottom Navigation Tray (Mobile) */}
      <div className="md:hidden h-[60px] border-t border-wa-border flex items-center justify-around bg-white shrink-0">
        <button
          onClick={() => setView('chats')}
          className={`flex flex-col items-center gap-1 ${view === 'chats' ? 'text-wa-teal' : 'text-wa-gray'}`}
        >
          <MessageSquare size={24} />
          <span className="text-[10px] font-medium">Sohbetler</span>
        </button>
        <button
          onClick={() => setView('status')}
          className={`flex flex-col items-center gap-1 ${view === 'status' ? 'text-wa-teal' : 'text-wa-gray'}`}
        >
          <CircleDashed size={24} />
          <span className="text-[10px] font-medium">Durum</span>
        </button>
        <button
          onClick={() => setView('profile')}
          className={`flex flex-col items-center gap-1 ${view === 'profile' ? 'text-wa-teal' : 'text-wa-gray'}`}
        >
          <Users size={24} />
          <span className="text-[10px] font-medium">Profil</span>
        </button>
      </div>
    </div>
  );
}
