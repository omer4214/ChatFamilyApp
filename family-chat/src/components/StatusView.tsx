'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X } from 'lucide-react';
import StoryViewer from './StoryViewer';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#533b4c', '#6e257e'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAddingText, setIsAddingText] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColorIndex, setBgColorIndex] = useState(0);
  const [viewingUser, setViewingUser] = useState<{user: User, statuses: StatusUpdate[]} | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, BG_COLORS[bgColorIndex]);
      setStatusText('');
      setIsAddingText(false);
    }
  };

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);
  const otherUsersWithStatuses = users
    .filter(u => u.id !== currentUser?.id && !u.isGroup)
    .map(u => ({
      user: u,
      userStatuses: statuses.filter(s => s.userId === u.id)
    }))
    .filter(item => item.userStatuses.length > 0);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => {
            if (myStatuses.length > 0) {
               setViewingUser({ user: currentUser!, statuses: myStatuses });
            } else {
               setIsAddingText(true);
            }
          }}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50 bg-gray-200'}`}>
              {myStatuses.length > 0 ? (
                 <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                    {currentUser?.avatar}
                 </div>
              ) : currentUser?.avatar}
            </div>
            {myStatuses.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatuses.length > 0 ? format(myStatuses[0].timestamp, 'HH:mm', { locale: tr }) : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {otherUsersWithStatuses.length > 0 ? (
            otherUsersWithStatuses.map(({user, userStatuses}) => (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => setViewingUser({ user, statuses: userStatuses })}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {format(userStatuses[0].timestamp, 'HH:mm', { locale: tr })}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-wa-gray text-sm italic">
              Henüz bir güncelleme yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      {!isAddingText && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-3">
          <div
            className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
            onClick={() => setIsAddingText(true)}
          >
            <Type size={20} />
          </div>
          <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
            <Camera size={24} />
          </div>
        </div>
      )}

      {/* Add Text Status Modal Overlay */}
      {isAddingText && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 transition-all animate-in fade-in"
          style={{ backgroundColor: BG_COLORS[bgColorIndex] }}
        >
          <div className="absolute top-6 left-6 flex gap-6 text-white">
            <X className="cursor-pointer" onClick={() => setIsAddingText(false)} />
          </div>
          <div className="absolute top-6 right-6 flex gap-6 text-white">
             <div
               className="w-8 h-8 rounded-full border-2 border-white cursor-pointer flex items-center justify-center"
               onClick={() => setBgColorIndex((bgColorIndex + 1) % BG_COLORS.length)}
             >
                🎨
             </div>
          </div>

          <textarea
            autoFocus
            className="bg-transparent border-none outline-none text-white text-3xl font-bold text-center w-full placeholder:text-white/50 resize-none"
            placeholder="Durumunuzu yazın..."
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
          />

          <button
            onClick={handleAddStatus}
            disabled={!statusText.trim()}
            className="absolute bottom-6 right-6 w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-xl disabled:opacity-50"
          >
            <Plus size={28} />
          </button>
        </div>
      )}

      {/* Story Viewer Overlay */}
      {viewingUser && (
        <StoryViewer
          user={viewingUser.user}
          statuses={viewingUser.statuses}
          onClose={() => setViewingUser(null)}
        />
      )}
    </div>
  );
}
