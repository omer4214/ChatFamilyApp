'use client';

import React, { useState } from 'react';
import { useChat, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Check } from 'lucide-react';
import StoryViewer from './StoryViewer';

const STATUS_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#ff5722', '#e91e63', '#9c27b0'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [showEditor, setShowEditor] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [selectedColor, setSelectedColor] = useState(STATUS_COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, selectedColor);
      setStatusText('');
      setShowEditor(false);
    }
  };

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {viewingUser && (
        <StoryViewer
          user={viewingUser}
          stories={statuses.filter(s => s.userId === viewingUser.id)}
          onClose={() => setViewingUser(null)}
        />
      )}

      {showEditor && (
        <div className="fixed inset-0 z-50 flex flex-col" style={{ backgroundColor: selectedColor }}>
          <div className="flex justify-between p-4 text-white">
            <X className="cursor-pointer" onClick={() => setShowEditor(false)} />
            <div className="flex gap-4">
              <Type className="cursor-pointer" />
              <div
                className="w-6 h-6 rounded-full border-2 border-white cursor-pointer"
                onClick={() => setSelectedColor(STATUS_COLORS[(STATUS_COLORS.indexOf(selectedColor) + 1) % STATUS_COLORS.length])}
              />
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              autoFocus
              placeholder="Bir durum yazın"
              className="bg-transparent text-white text-3xl md:text-5xl font-bold text-center outline-none resize-none w-full placeholder:text-white/50"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
            />
          </div>
          <div className="p-6 flex justify-end">
            <button
              className="w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-lg"
              onClick={handleAddStatus}
            >
              <Check size={28} />
            </button>
          </div>
        </div>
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
          onClick={() => myStatuses.length > 0 ? setViewingUser(currentUser) : setShowEditor(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full p-0.5 ${myStatuses.length > 0 ? 'border-2 border-wa-green' : ''}`}>
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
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
              {myStatuses.length > 0 ? 'Son durum güncellemesini görün' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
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
                  <p className="text-sm text-wa-gray">Bugün 10:45</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
          onClick={() => setShowEditor(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
