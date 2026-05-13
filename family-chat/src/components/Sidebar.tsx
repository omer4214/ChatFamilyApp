'use client';

import React, { useState } from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed, LogOut } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import StatusView from './StatusView';
import ProfileView from './ProfileView';

type ViewType = 'chats' | 'status' | 'profile';

export default function Sidebar() {
  const { users, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser, setCurrentUser } = useChat();
  const [currentView, setCurrentView] = useState<ViewType>('chats');

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  if (currentView === 'profile') {
    return (
      <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white">
        <ProfileView onClose={() => setCurrentView('chats')} />
      </div>
    );
  }

  return (
    <div className="w-[30%] min-w-[400px] border-r border-wa-border flex h-full bg-white">
      {/* Navigation Tray */}
      <div className="w-[60px] bg-wa-bg flex flex-col items-center py-4 justify-between shrink-0 border-r border-wa-border/50">
        <div className="flex flex-col gap-6 items-center">
          <div
            className={`p-2 rounded-full cursor-pointer transition-colors ${currentView === 'chats' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border/50'}`}
            onClick={() => setCurrentView('chats')}
            title="Sohbetler"
          >
            <MessageSquare size={24} />
          </div>
          <div
            className={`p-2 rounded-full cursor-pointer transition-colors ${currentView === 'status' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border/50'}`}
            onClick={() => setCurrentView('status')}
            title="Durum"
          >
            <CircleDashed size={24} />
          </div>
        </div>
        <div className="flex flex-col gap-6 items-center">
          <div
            className="w-10 h-10 rounded-full cursor-pointer overflow-hidden flex items-center justify-center text-xl bg-wa-border"
            onClick={() => setCurrentView('profile')}
            title="Profil"
          >
            {currentUser?.avatar || '👤'}
          </div>
          <div
            className="p-2 rounded-full cursor-pointer text-wa-gray hover:bg-wa-border/50 transition-colors"
            onClick={handleLogout}
            title="Çıkış Yap"
          >
            <LogOut size={24} />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {currentView === 'chats' ? (
          <>
            {/* Header */}
            <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
              <h1 className="text-xl font-bold">Sohbetler</h1>
              <div className="flex gap-4 text-wa-gray">
                <MessageSquare size={20} className="cursor-pointer" />
                <MoreVertical size={20} className="cursor-pointer" />
              </div>
            </div>

            {/* Search and Filter */}
            <div className="p-2 shrink-0 flex items-center gap-2 border-b border-wa-border/30">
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
                  (m) => m.senderId === user.id || (m.receiverId === user.id && !user.isGroup) || (user.isGroup && m.receiverId === user.id)
                );
                const lastMessage = userMessages[userMessages.length - 1];

                return (
                  <div
                    key={user.id}
                    onClick={() => setActiveChat(user)}
                    className={`flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30 transition-colors ${
                      activeChat?.id === user.id ? 'bg-wa-bg' : ''
                    }`}
                  >
                    <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl">
                      {user.avatar}
                    </div>
                    <div className="ml-4 flex-1 overflow-hidden">
                      <div className="flex justify-between items-baseline">
                        <span className="font-medium truncate">{user.name}</span>
                        {lastMessage && (
                          <span className={`text-xs ml-2 shrink-0 ${lastMessage.status !== 'read' && lastMessage.senderId !== currentUser?.id ? 'text-wa-green font-bold' : 'text-wa-gray'}`}>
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
                            <span className={lastMessage.deleted ? 'italic text-wa-gray/60' : ''}>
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
            </div>
          </>
        ) : (
          <StatusView />
        )}
      </div>
    </div>
  );
}
