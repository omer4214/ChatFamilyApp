'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#667781', '#9c27b0', '#e91e63'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [isAddingText, setIsAddingText] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, bgColor);
      setStatusText('');
      setIsAddingText(false);
    }
  };

  const myStatusUpdates = statusUpdates.filter(s => s.userId === currentUser?.id);

  const userStatusMap = statusUpdates.reduce((acc, status) => {
    if (!acc[status.userId]) acc[status.userId] = [];
    acc[status.userId].push(status);
    return acc;
  }, {} as { [userId: string]: StatusUpdate[] });

  if (viewingUser) {
    return (
      <StoryViewer
        user={viewingUser}
        stories={userStatusMap[viewingUser.id] || []}
        onClose={() => setViewingUser(null)}
      />
    );
  }

  if (isAddingText) {
    return (
      <div className="flex flex-col h-full transition-all duration-300" style={{ backgroundColor: bgColor }}>
        <div className="p-4 flex items-center justify-between text-white">
          <button onClick={() => setIsAddingText(false)}>
            <X size={24} />
          </button>
          <div className="flex gap-4">
             <div className="flex gap-1 overflow-x-auto max-w-[200px] p-1">
                {BG_COLORS.map(color => (
                  <button
                    key={color}
                    className={`w-6 h-6 rounded-full border-2 ${bgColor === color ? 'border-white' : 'border-transparent'}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setBgColor(color)}
                  />
                ))}
             </div>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-8">
          <textarea
            className="bg-transparent text-white text-3xl md:text-4xl font-medium text-center outline-none w-full placeholder:text-white/50"
            placeholder="Bir durum yazın..."
            autoFocus
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
          />
        </div>
        <div className="p-6 flex justify-end">
          <button
            onClick={handleAddStatus}
            disabled={!statusText.trim()}
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
              statusText.trim() ? 'bg-wa-green text-white scale-110' : 'bg-wa-green/50 text-white/50'
            }`}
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
          <button onClick={() => setView('chats')}>
            <ArrowLeft className="cursor-pointer" />
          </button>
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => myStatusUpdates.length > 0 && currentUser && setViewingUser(currentUser)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatusUpdates.length > 0 ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200 opacity-50'}`}>
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                {currentUser?.avatar}
              </div>
            </div>
            <button
              className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white hover:scale-110 transition-transform"
              onClick={(e) => {
                e.stopPropagation();
                setIsAddingText(true);
              }}
            >
              <Plus size={14} strokeWidth={3} />
            </button>
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatusUpdates.length > 0
                ? formatDistanceToNow(myStatusUpdates[0].timestamp, { addSuffix: true, locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'
              }
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status (Mocked & Real) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
            const updates = userStatusMap[user.id] || [];
            if (updates.length === 0) return null;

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
                    {formatDistanceToNow(updates[0].timestamp, { addSuffix: true, locale: tr })}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Mock others if none have real status */}
          {Object.keys(userStatusMap).filter(id => id !== currentUser?.id).length === 0 && (
             <div className="p-8 text-center text-wa-gray text-sm italic">
                Henüz güncel durum yok
             </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <button
          onClick={() => setIsAddingText(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-wa-border transition-colors"
        >
          <Type size={20} />
        </button>
        <button className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </button>
      </div>
    </div>
  );
}
