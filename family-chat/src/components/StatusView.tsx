'use client';

import React, { useState } from 'react';
import { useChat, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Check } from 'lucide-react';
import StoryViewer from './StoryViewer';

const STATUS_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#53616c', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(STATUS_COLORS[0]);
  const [activeStoryUser, setActiveStoryUser] = useState<User | null>(null);

  const handlePostStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, bgColor);
      setStatusText('');
      setIsAdding(false);
    }
  };

  const myStatus = statusUpdates.filter(s => s.userId === currentUser?.id);
  const othersStatus = users.filter(u => !u.isGroup && u.id !== currentUser?.id).map(user => ({
    user,
    hasUpdates: statusUpdates.some(s => s.userId === user.id)
  })).filter(item => item.hasUpdates);

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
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
          onClick={() => myStatus.length > 0 ? setActiveStoryUser(currentUser) : setIsAdding(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${myStatus.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50'}`}>
               <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                  {currentUser?.avatar}
               </div>
            </div>
            {myStatus.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatus.length > 0 ? 'Durumunuzu görmek için dokunun' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        {othersStatus.length > 0 && <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>}

        {/* Others' Status */}
        <div className="bg-white">
          {othersStatus.map(({ user }) => (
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
          ))}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-wa-border transition-colors"
          onClick={() => setIsAdding(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>

      {/* Add Status Overlay */}
      {isAdding && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 animate-in zoom-in duration-200" style={{ backgroundColor: bgColor }}>
           <div className="absolute top-8 left-8 flex gap-6 text-white">
              <X className="cursor-pointer" onClick={() => setIsAdding(false)} />
           </div>
           <div className="absolute top-8 right-8 flex gap-6 text-white">
              <div
                className="w-8 h-8 rounded-full border-2 border-white cursor-pointer"
                onClick={() => setBgColor(STATUS_COLORS[(STATUS_COLORS.indexOf(bgColor) + 1) % STATUS_COLORS.length])}
              />
              <Check className="cursor-pointer" onClick={handlePostStatus} />
           </div>

           <textarea
             className="w-full bg-transparent border-none outline-none text-white text-center text-4xl font-medium placeholder:text-white/50 resize-none h-auto"
             placeholder="Durumunuzu yazın"
             value={statusText}
             onChange={(e) => setStatusText(e.target.value)}
             autoFocus
           />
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
