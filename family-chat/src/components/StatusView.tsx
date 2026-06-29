'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';

const STATUS_COLORS = [
  '#075e54', '#128c7e', '#25d366', '#34b7f1', '#7b1fa2', '#c2185b', '#e64a19', '#afb42b'
];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(STATUS_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<string | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);
  const othersStatuses = users
    .filter(u => !u.isGroup && u.id !== currentUser?.id)
    .map(u => ({
      user: u,
      statuses: statuses.filter(s => s.userId === u.id)
    }))
    .filter(item => item.statuses.length > 0);

  if (isAddingStatus) {
    return (
      <div className="flex flex-col h-full items-center justify-center p-8 transition-colors duration-500 relative" style={{ backgroundColor: bgColor }}>
        <button
           onClick={() => setIsAddingStatus(false)}
           className="absolute top-8 left-8 text-white p-2 hover:bg-white/10 rounded-full"
        >
          <X size={28} />
        </button>

        <div className="flex gap-2 absolute top-8 right-8">
           {STATUS_COLORS.map(color => (
             <button
               key={color}
               onClick={() => setBgColor(color)}
               className={`w-6 h-6 rounded-full border-2 ${bgColor === color ? 'border-white' : 'border-transparent'}`}
               style={{ backgroundColor: color }}
             />
           ))}
        </div>

        <textarea
          autoFocus
          placeholder="Durumunuzu yazın..."
          className="bg-transparent text-white text-3xl font-medium text-center outline-none w-full max-w-lg placeholder:text-white/50 resize-none"
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
          rows={3}
        />

        <button
          onClick={handleAddStatus}
          className="absolute bottom-8 right-8 w-14 h-14 bg-wa-green text-white rounded-full shadow-lg flex items-center justify-center hover:bg-wa-teal transition-colors"
        >
          <Send size={24} />
        </button>
      </div>
    );
  }

  const viewingUserData = viewingUser === currentUser?.id
    ? { user: currentUser!, statuses: myStatuses }
    : othersStatuses.find(o => o.user.id === viewingUser);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {viewingUser && viewingUserData && (
        <StoryViewer
          user={viewingUserData.user}
          statuses={viewingUserData.statuses}
          onClose={() => setViewingUser(null)}
        />
      )}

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
          onClick={() => myStatuses.length > 0 ? setViewingUser(currentUser!.id) : setIsAddingStatus(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : ''}`}>
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center opacity-80">
                {currentUser?.avatar}
              </div>
            </div>
            {myStatuses.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatuses.length > 0 ? 'Bugün güncellendi' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
          {myStatuses.length > 0 && (
            <button
               onClick={(e) => { e.stopPropagation(); setIsAddingStatus(true); }}
               className="p-2 text-wa-teal hover:bg-wa-bg rounded-full"
            >
              <Plus size={20} />
            </button>
          )}
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {othersStatuses.length > 0 ? (
            othersStatuses.map(({ user }) => (
              <div
                key={user.id}
                onClick={() => setViewingUser(user.id)}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">Bugün 10:45</p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-wa-gray text-sm">
              Henüz yeni bir güncelleme yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          onClick={() => setIsAddingStatus(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200 transition-colors"
        >
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
