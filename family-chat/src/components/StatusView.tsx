'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#667781', '#ff5a5f', '#7b1fa2'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  const getStatusForUser = (userId: string) => {
    return statusUpdates.filter(s => s.userId === userId);
  };

  if (isAddingStatus) {
    return (
      <div className="flex flex-col h-full animate-in slide-in-from-bottom duration-300" style={{ backgroundColor: bgColor }}>
        <div className="flex justify-between p-4 text-white">
          <button onClick={() => setIsAddingStatus(false)} aria-label="Kapat">
            <X size={28} />
          </button>
          <div className="flex gap-4">
             <button onClick={() => setBgColor(BG_COLORS[(BG_COLORS.indexOf(bgColor) + 1) % BG_COLORS.length])} aria-label="Renk Değiştir">
                <div className="w-8 h-8 rounded-full border-2 border-white" style={{ backgroundColor: BG_COLORS[(BG_COLORS.indexOf(bgColor) + 1) % BG_COLORS.length] }}></div>
             </button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
           <textarea
            autoFocus
            placeholder="Durumunuzu yazın..."
            className="bg-transparent text-white text-3xl font-medium text-center outline-none w-full resize-none placeholder:text-white/50"
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
           />
        </div>
        <div className="p-4 flex justify-end">
           <button
            onClick={handleAddStatus}
            className="w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
           >
              <Send size={24} />
           </button>
        </div>
      </div>
    );
  }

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
            const mine = getStatusForUser(currentUser?.id || '');
            if (mine.length > 0 && currentUser) setViewingUser(currentUser);
          }}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${getStatusForUser(currentUser?.id || '').length > 0 ? 'border-2 border-wa-green p-0.5' : ''}`}>
               <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                  {currentUser?.avatar}
               </div>
            </div>
            <div
              className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white"
              onClick={(e) => {
                e.stopPropagation();
                setIsAddingStatus(true);
              }}
            >
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {getStatusForUser(currentUser?.id || '').length > 0
                ? format(getStatusForUser(currentUser?.id || '')[0].timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm uppercase">Son Güncellemeler</div>

        {/* Others' Status (Mocked + Actual) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
            const userStatus = getStatusForUser(user.id);
            // Mix mock status for demo if no real status
            const hasStatus = userStatus.length > 0;

            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => {
                   if (hasStatus) setViewingUser(user);
                }}
              >
                <div className={`w-12 h-12 rounded-full ${hasStatus ? 'border-2 border-wa-green p-0.5' : 'bg-gray-100 p-0.5'}`}>
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {hasStatus ? format(userStatus[userStatus.length-1].timestamp, 'HH:mm', { locale: tr }) : 'Dün 22:15'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
        <button
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-wa-bg transition-colors"
          onClick={() => setIsAddingStatus(true)}
          aria-label="Metin Durumu"
        >
          <Type size={20} />
        </button>
        <button
          className="w-14 h-14 bg-wa-green text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          aria-label="Kamera Durumu"
        >
          <Camera size={24} />
        </button>
      </div>

      {/* Story Viewer Overlay */}
      {viewingUser && (
        <StoryViewer
          user={viewingUser}
          status={getStatusForUser(viewingUser.id)}
          onClose={() => setViewingUser(null)}
        />
      )}
    </div>
  );
}
