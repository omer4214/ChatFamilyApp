'use client';

import React from 'react';
import { Search, MoreVertical, MessageSquare, Filter, CircleDashed, Camera, Pencil } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function Sidebar() {
  const { users, activeChat, setActiveChat, messages, searchQuery, setSearchQuery, currentUser, setCurrentUser, view, setView } = useChat();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full w-[35%] min-w-[380px] border-r border-wa-border">
      {/* Navigation Tray */}
      <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 justify-between shrink-0">
        <div className="flex flex-col gap-6 items-center w-full">
           <div
            onClick={() => setView('chats')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'chats' ? 'bg-gray-300 text-black' : 'text-wa-gray hover:bg-gray-200'}`}
          >
            <MessageSquare size={24} />
          </div>
          <div
            onClick={() => setView('status')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'status' ? 'bg-gray-300 text-black' : 'text-wa-gray hover:bg-gray-200'}`}
          >
            <CircleDashed size={24} />
          </div>
        </div>
        <div
          onClick={() => setView('profile')}
          className={`p-1 rounded-full cursor-pointer transition-colors mb-2 ${view === 'profile' ? 'ring-2 ring-wa-teal' : ''}`}
        >
          <div className="w-8 h-8 bg-wa-bg rounded-full flex items-center justify-center text-lg">
            {currentUser?.avatar || '👤'}
          </div>
        </div>
      </div>

      {/* Main Sidebar Content */}
      <div className="flex-1 flex flex-col h-full bg-white overflow-hidden">
        {/* Header */}
        <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
          <h1 className="text-xl font-bold text-[#111b21]">
            {view === 'chats' ? 'Sohbetler' : view === 'status' ? 'Durum' : 'Profil'}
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
                    <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-2xl overflow-hidden">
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
                            {lastMessage.senderId === currentUser?.id && (
                              <span className={lastMessage.status === 'read' ? 'text-blue-400' : ''}>
                                {lastMessage.status === 'read' ? '✓✓' : '✓'}
                              </span>
                            )}
                            <span className="truncate">
                              {user.isGroup && lastMessage.senderId !== currentUser?.id && (
                                <span className="font-medium mr-1 text-xs">
                                  {users.find(u => u.id === lastMessage.senderId)?.name.split(' ')[0]}:
                                </span>
                              )}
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
          </>
        )}

        {view === 'status' && (
           <div className="flex-1 bg-white flex flex-col">
              <div className="p-4 flex items-center gap-4 cursor-pointer hover:bg-wa-bg">
                 <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {currentUser?.avatar || '👤'}
                 </div>
                 <div className="flex-1">
                    <div className="font-medium">Durumum</div>
                    <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için tıklayın</div>
                 </div>
              </div>
              <div className="px-8 py-4 text-wa-teal font-medium text-sm uppercase bg-wa-bg">GÜNCEL</div>
              <div className="flex-1 overflow-y-auto">
                 {users.filter(u => !u.isGroup).map(user => (
                    <div key={user.id} className="p-4 flex items-center gap-4 cursor-pointer hover:bg-wa-bg border-b border-wa-border/30">
                       <div className="p-[2px] rounded-full border-2 border-wa-green">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                             {user.avatar}
                          </div>
                       </div>
                       <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-sm text-wa-gray">bugün 12:45</div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {view === 'profile' && (
           <div className="flex-1 bg-wa-bg flex flex-col items-center">
              <div className="w-full p-8 flex flex-col items-center">
                 <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center mb-8 text-6xl shadow-sm relative group cursor-pointer">
                   {currentUser?.avatar || '👤'}
                   <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera size={24} className="text-white" />
                   </div>
                 </div>
                 <div className="w-full bg-white p-6 shadow-sm mb-4">
                    <label className="text-wa-teal text-xs font-medium block mb-2 uppercase">Adınız</label>
                    <div className="flex justify-between items-center">
                       <input
                         type="text"
                         defaultValue={currentUser?.name}
                         onBlur={(e) => {
                            if (currentUser && e.target.value !== currentUser.name) {
                               const updated = {...currentUser, name: e.target.value};
                               setCurrentUser(updated);
                               localStorage.setItem('family_chat_user', JSON.stringify(updated));
                            }
                         }}
                         className="text-lg bg-transparent border-b border-transparent focus:border-wa-teal outline-none w-full"
                       />
                       <Pencil size={18} className="text-wa-gray cursor-pointer shrink-0 ml-2" />
                    </div>
                 </div>
                 <div className="w-full bg-white p-6 shadow-sm">
                    <label className="text-wa-teal text-xs font-medium block mb-2 uppercase">Hakkımda</label>
                    <div className="flex justify-between items-center">
                       <div className="text-lg">Müsait</div>
                       <Pencil size={18} className="text-wa-gray cursor-pointer" />
                    </div>
                 </div>
              </div>
           </div>
        )}
      </div>
    </div>
  );
}
