'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed, LogOut } from 'lucide-react';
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
    setCurrentUser,
    view,
    setView
  } = useChat();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  return (
    <div className="w-[450px] flex h-full shrink-0 border-r border-wa-border">
      {/* Navigation Rail (WhatsApp Web Style) */}
      <div className="w-[60px] bg-wa-sidebar-header flex flex-col items-center py-4 justify-between border-r border-wa-border/50 shrink-0">
        <div className="flex flex-col items-center gap-6 text-wa-gray w-full">
          <div
            className={`p-2 cursor-pointer rounded-full hover:bg-wa-border/30 transition-colors ${view === 'chats' ? 'text-wa-teal bg-wa-border/30' : ''}`}
            onClick={() => setView('chats')}
            title="Sohbetler"
          >
            <MessageSquare size={24} />
          </div>
          <div
            className={`p-2 cursor-pointer rounded-full hover:bg-wa-border/30 transition-colors ${view === 'status' ? 'text-wa-teal bg-wa-border/30' : ''}`}
            onClick={() => setView('status')}
            title="Durum"
          >
            <CircleDashed size={24} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-6 text-wa-gray w-full">
            <div
                className={`p-2 cursor-pointer rounded-full hover:bg-wa-border/30 transition-colors ${view === 'profile' ? 'text-wa-teal bg-wa-border/30' : ''}`}
                onClick={() => setView('profile')}
                title="Profil"
            >
                <div className="w-7 h-7 bg-wa-bg rounded-full flex items-center justify-center text-sm border border-wa-border">
                    {currentUser?.avatar || '👤'}
                </div>
            </div>
            <div
                className="p-2 cursor-pointer rounded-full hover:bg-red-100 text-wa-gray hover:text-red-500 transition-colors"
                onClick={handleLogout}
                title="Çıkış Yap"
            >
                <LogOut size={24} />
            </div>
        </div>
      </div>

      {/* View Content */}
      <div className="flex-1 flex flex-col h-full bg-white min-w-0">
        {view === 'status' ? (
          <StatusView />
        ) : view === 'profile' ? (
          <ProfileView />
        ) : (
          <>
            {/* Header */}
            <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
              <h1 className="text-xl font-bold">Sohbetler</h1>
              <div className="flex gap-4 text-wa-gray">
                <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer">
                    <MessageSquare size={20} />
                </div>
                <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer">
                    <MoreVertical size={20} />
                </div>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="p-2 shrink-0 flex items-center gap-2 px-4">
              <div className="bg-wa-bg flex-1 flex items-center px-3 py-1.5 rounded-lg border-b border-transparent focus-within:border-wa-teal transition-all">
                <Search size={18} className="text-wa-gray mr-4" />
                <input
                  type="text"
                  placeholder="Ara veya yeni sohbet başlat"
                  className="bg-transparent outline-none text-sm w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Filter size={20} className="text-wa-gray cursor-pointer hover:text-wa-teal" />
            </div>

            {/* Chat List */}
            <div className="flex-1 overflow-y-auto">
              {filteredUsers.map((user) => {
                const userMessages = messages.filter(
                  (m) => user.isGroup
                    ? m.receiverId === user.id
                    : (m.senderId === user.id && m.receiverId === currentUser?.id) ||
                      (m.senderId === currentUser?.id && m.receiverId === user.id)
                );
                const lastMessage = userMessages[userMessages.length - 1];

                return (
                  <div
                    key={user.id}
                    onClick={() => setActiveChat(user)}
                    className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30 mx-2 rounded-lg transition-colors ${
                      activeChat?.id === user.id ? 'bg-wa-bg' : ''
                    }`}
                  >
                    <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl shadow-sm">
                      {user.avatar}
                    </div>
                    <div className="ml-4 flex-1 overflow-hidden">
                      <div className="flex justify-between items-baseline">
                        <span className="font-medium truncate text-[16px]">{user.name}</span>
                        {lastMessage && (
                          <span className="text-xs text-wa-gray ml-2 shrink-0">
                            {format(lastMessage.timestamp, 'HH:mm', { locale: tr })}
                          </span>
                        )}
                      </div>
                      <div className="text-[14px] text-wa-gray truncate flex items-center gap-1">
                        {lastMessage ? (
                          <>
                            {lastMessage.senderId === currentUser?.id && !lastMessage.deleted && (
                              <span className={lastMessage.status === 'read' ? 'text-blue-400 font-bold' : ''}>
                                {lastMessage.status === 'read' ? '✓✓' : '✓'}
                              </span>
                            )}
                            <span className={lastMessage.deleted ? 'italic opacity-60' : ''}>
                                {lastMessage.text}
                            </span>
                          </>
                        ) : (
                          'Henüz mesaj yok'
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {filteredUsers.length === 0 && (
                <div className="p-8 text-center text-wa-gray text-sm">
                    Arama sonucu bulunamadı.
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
