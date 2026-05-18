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

  return (
    <div className="w-[30%] min-w-[350px] border-r border-wa-border flex h-full bg-white">
      {/* Navigation Tray */}
      <div className="w-16 bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 gap-4 shrink-0">
        <div
          onClick={() => setView('chats')}
          className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'chats' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border/50'}`}
          title="Sohbetler"
        >
          <MessageSquare size={24} />
        </div>
        <div
          onClick={() => setView('status')}
          className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'status' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border/50'}`}
          title="Durum"
        >
          <CircleDashed size={24} />
        </div>
        <div className="mt-auto flex flex-col gap-4 items-center">
          <div
            onClick={() => setView('profile')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'profile' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border/50'}`}
            title="Profil"
          >
            <UserCircle size={24} />
          </div>
          <div className="w-10 h-10 bg-wa-bg rounded-full flex items-center justify-center text-xl cursor-pointer">
            {currentUser?.avatar || '👤'}
          </div>
        </div>
      </div>

      {/* Main Sidebar Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
          <h1 className="text-xl font-bold text-[#111b21]">
            {view === 'chats' && 'Sohbetler'}
            {view === 'status' && 'Durum'}
            {view === 'profile' && 'Profil'}
          </h1>
          <div className="flex gap-4 text-wa-gray">
             {view === 'chats' && (
               <>
                 <MessageSquare size={20} className="cursor-pointer" />
                 <MoreVertical size={20} className="cursor-pointer" />
               </>
             )}
          </div>
        </div>

        {view === 'chats' && (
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
                            {lastMessage.senderId === currentUser?.id && !lastMessage.deleted && (
                              <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                                {lastMessage.status === 'read' ? '✓✓' : '✓'}
                              </span>
                            )}
                            <span className={lastMessage.deleted ? 'italic' : ''}>{lastMessage.text}</span>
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
        )}

        {view === 'status' && <StatusView />}
        {view === 'profile' && <ProfileView />}
      </div>
    </div>
  );
}
