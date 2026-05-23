'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed, UserCircle } from 'lucide-react';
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

  const renderContent = () => {
    switch (view) {
      case 'status':
        return <StatusView />;
      case 'profile':
        return <ProfileView />;
      default:
        return (
          <>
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
                  (m) => (m.senderId === user.id && !user.isGroup) ||
                         (m.receiverId === user.id) ||
                         (user.isGroup && m.receiverId === user.id)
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
                    <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl relative">
                      {user.avatar}
                      {user.online && !user.isGroup && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-wa-green border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div className="ml-4 flex-1 overflow-hidden">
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
                            {lastMessage.senderId === currentUser?.id && (
                              <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                                {lastMessage.status === 'read' ? '✓✓' : '✓'}
                              </span>
                            )}
                            {user.isGroup && lastMessage.senderId !== currentUser?.id && (
                               <span className="font-medium">{lastMessage.senderName}: </span>
                            )}
                            <span>{lastMessage.text}</span>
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
          </>
        );
    }
  };

  return (
    <div className="w-full h-full border-r border-wa-border flex bg-white">
      {/* Navigation Tray */}
      <div className="w-[60px] bg-wa-sidebar-header flex flex-col items-center py-4 justify-between border-r border-wa-border/50 shrink-0">
        <div className="flex flex-col gap-6 items-center">
          <div
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'chats' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
            onClick={() => setView('chats')}
            title="Sohbetler"
          >
            <MessageSquare size={24} className={view === 'chats' ? 'text-wa-teal' : 'text-wa-gray'} />
          </div>
          <div
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'status' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
            onClick={() => setView('status')}
            title="Durum"
          >
            <CircleDashed size={24} className={view === 'status' ? 'text-wa-teal' : 'text-wa-gray'} />
          </div>
        </div>
        <div
          className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'profile' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
          onClick={() => setView('profile')}
          title="Profil"
        >
          <UserCircle size={24} className={view === 'profile' ? 'text-wa-teal' : 'text-wa-gray'} />
        </div>
      </div>

      {/* Main Sidebar Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
          <h1 className="text-xl font-bold text-gray-800">
            {view === 'chats' ? 'Sohbetler' : view === 'status' ? 'Durum' : 'Profil'}
          </h1>
          <div className="flex gap-4 text-wa-gray">
             <MoreVertical size={20} className="cursor-pointer" />
          </div>
        </div>

        {renderContent()}
      </div>
    </div>
  );
}
