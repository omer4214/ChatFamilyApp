'use client';

import React, { useState } from 'react';
import { useChat, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Edit3, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ff5722', '#e91e63', '#9c27b0'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [selectedColor, setSelectedColor] = useState(BG_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, selectedColor);
      setStatusText('');
      setIsAdding(false);
    }
  };

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {isAdding && (
        <div className="absolute inset-0 z-50 flex flex-col" style={{ backgroundColor: selectedColor }}>
          <div className="p-4 flex justify-between items-center text-white">
            <button onClick={() => setIsAdding(false)}><X size={24} /></button>
            <div className="flex gap-4">
              <button onClick={() => setSelectedColor(BG_COLORS[(BG_COLORS.indexOf(selectedColor) + 1) % BG_COLORS.length])}>
                <div className="w-6 h-6 border-2 border-white rounded-full" />
              </button>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              autoFocus
              className="bg-transparent text-white text-3xl md:text-4xl text-center outline-none w-full font-bold placeholder:text-white/50 resize-none"
              placeholder="Bir durum yazın..."
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleAddStatus())}
            />
          </div>
          <div className="p-6 flex justify-end">
            <button
              onClick={handleAddStatus}
              className="w-14 h-14 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center shadow-lg transition-colors"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      )}

      {viewingUser && (
        <StoryViewer
          user={viewingUser}
          stories={statuses.filter(s => s.userId === viewingUser.id)}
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
          onClick={() => myStatuses.length > 0 ? setViewingUser(currentUser) : setIsAdding(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200 opacity-50'}`}>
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
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatuses.length > 0
                ? format(myStatuses[0].timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        <div className="bg-white">
          {users.filter(u => u.id !== currentUser?.id && !u.isGroup).map((user) => {
            const userStories = statuses.filter(s => s.userId === user.id);
            if (userStories.length === 0) return null;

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
                    {format(userStories[0].timestamp, 'HH:mm', { locale: tr })}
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
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-100"
          onClick={() => setIsAdding(true)}
        >
          <Edit3 size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
