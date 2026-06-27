'use client';

import React, { useState } from 'react';
import { useChat, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Edit3, X, Check } from 'lucide-react';
import StoryViewer from './StoryViewer';

const STATUS_COLORS = [
  '#075e54', '#128c7e', '#25d366', '#34b7f1',
  '#6b46c1', '#d53f8c', '#e53e3e', '#dd6b20',
  '#38a169', '#3182ce', '#805ad5', '#718096'
];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatus } = useChat();
  const [showEditor, setShowEditor] = useState(false);
  const [newStatusText, setNewStatusText] = useState('');
  const [selectedColor, setSelectedColor] = useState(STATUS_COLORS[0]);
  const [activeStoryUser, setActiveStoryUser] = useState<User | null>(null);

  const myStories = statusUpdates.filter(s => s.userId === currentUser?.id);

  const othersStories = users
    .filter(u => !u.isGroup && u.id !== currentUser?.id)
    .map(user => ({
      user,
      stories: statusUpdates.filter(s => s.userId === user.id)
    }))
    .filter(item => item.stories.length > 0);

  const handleAddStatus = () => {
    if (newStatusText.trim()) {
      addStatus(newStatusText, selectedColor);
      setNewStatusText('');
      setShowEditor(false);
    }
  };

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
          onClick={() => myStories.length > 0 ? setActiveStoryUser(currentUser) : setShowEditor(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStories.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50 bg-gray-200'}`}>
              {myStories.length > 0 ? (
                 <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                   {currentUser?.avatar}
                 </div>
              ) : currentUser?.avatar}
            </div>
            {myStories.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStories.length > 0 ? 'Bugün güncellendi' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm uppercase">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {othersStories.length > 0 ? (
            othersStories.map(({ user }) => (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => setActiveStoryUser(user)}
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
            <div className="p-8 text-center text-wa-gray text-sm italic">
              Henüz yeni bir güncelleme yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      {!showEditor && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
          <div
            className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200 transition-colors"
            onClick={() => setShowEditor(true)}
          >
            <Edit3 size={20} />
          </div>
          <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
            <Camera size={24} />
          </div>
        </div>
      )}

      {/* Status Editor Overlay */}
      {showEditor && (
        <div className="absolute inset-0 z-[150] flex flex-col" style={{ backgroundColor: selectedColor }}>
          <div className="p-4 flex justify-between items-center text-white">
            <button onClick={() => setShowEditor(false)}><X size={24} /></button>
            <div className="flex gap-4">
              <button onClick={() => setSelectedColor(STATUS_COLORS[Math.floor(Math.random() * STATUS_COLORS.length)])}>
                 🎨
              </button>
              <button
                onClick={handleAddStatus}
                className={`p-2 bg-white/20 rounded-full ${!newStatusText.trim() && 'opacity-50'}`}
                disabled={!newStatusText.trim()}
              >
                <Check size={24} />
              </button>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              className="bg-transparent text-white text-3xl font-medium text-center outline-none w-full placeholder:text-white/50 resize-none"
              placeholder="Bir durum yazın"
              value={newStatusText}
              onChange={(e) => setNewStatusText(e.target.value)}
              autoFocus
              maxLength={140}
            />
          </div>
          <div className="p-4 overflow-x-auto flex gap-2">
            {STATUS_COLORS.map(color => (
              <button
                key={color}
                className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-white' : 'border-transparent'}`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Story Viewer Overlay */}
      {activeStoryUser && (
        <StoryViewer
          user={activeStoryUser}
          stories={statusUpdates.filter(s => s.userId === activeStoryUser.id)}
          onClose={() => setActiveStoryUser(null)}
        />
      )}
    </div>
  );
}
