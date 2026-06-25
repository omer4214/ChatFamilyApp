'use client';

import React, { useState } from 'react';
import { useChat, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#ff5722', '#e91e63', '#9c27b0'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setIsAdding(false);
    }
  };

  const myStatuses = statuses.filter((s) => s.userId === currentUser?.id);
  const otherUsersWithStatuses = users.filter((u) => !u.isGroup && statuses.some((s) => s.userId === u.id));

  if (isAdding) {
    return (
      <div className="flex flex-col h-full items-center justify-center relative p-8" style={{ backgroundColor: bgColor }}>
        <button onClick={() => setIsAdding(false)} className="absolute top-8 left-8 text-white">
          <X size={28} />
        </button>
        <div className="flex gap-2 absolute top-8 right-8">
          {BG_COLORS.map(color => (
            <div
              key={color}
              className={`w-6 h-6 rounded-full cursor-pointer border-2 ${bgColor === color ? 'border-white' : 'border-transparent'}`}
              style={{ backgroundColor: color }}
              onClick={() => setBgColor(color)}
            />
          ))}
        </div>

        <textarea
          autoFocus
          className="bg-transparent text-white text-3xl md:text-5xl font-bold text-center outline-none w-full placeholder:text-white/50 resize-none"
          placeholder="Bir durum yazın..."
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
        />

        <button
          onClick={handleAddStatus}
          disabled={!statusText.trim()}
          className="absolute bottom-8 right-8 w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-lg disabled:opacity-50"
        >
          <Send size={24} />
        </button>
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
          onClick={() => myStatuses.length > 0 ? setViewingUser(currentUser) : setIsAdding(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50'}`}>
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                {currentUser?.avatar}
              </div>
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
              {myStatuses.length > 0 ? 'Durum güncellememi gör' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {otherUsersWithStatuses.length === 0 && (
            <p className="p-8 text-center text-wa-gray italic">Henüz güncelleme yok</p>
          )}
          {otherUsersWithStatuses.map((user) => {
            const userStatuses = statuses.filter(s => s.userId === user.id);
            const latestStatus = userStatuses[0];
            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => setViewingUser(user)}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {new Date(latestStatus.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>

      {viewingUser && (
        <StoryViewer
          user={viewingUser}
          statuses={statuses.filter(s => s.userId === viewingUser.id)}
          onClose={() => setViewingUser(null)}
        />
      )}
    </div>
  );
}
