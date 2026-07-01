'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Send } from 'lucide-react';
import StoryViewer from './StoryViewer';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#667781', '#9c27b0', '#e91e63'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColorIndex, setBgColorIndex] = useState(0);
  const [activeStory, setActiveStory] = useState<{status: StatusUpdate, user: any} | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, BG_COLORS[bgColorIndex]);
      setStatusText('');
      setIsAdding(false);
    }
  };

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);
  const otherUsersWithStatuses = users.filter(u => !u.isGroup && statuses.some(s => s.userId === u.id));

  if (isAdding) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center p-8 relative transition-colors duration-500"
        style={{ backgroundColor: BG_COLORS[bgColorIndex] }}
      >
        <div className="absolute top-8 left-4 right-4 flex justify-between text-white">
          <X className="cursor-pointer" onClick={() => setIsAdding(false)} />
          <div className="flex gap-6">
             <Type
              className="cursor-pointer"
              onClick={() => setBgColorIndex((prev) => (prev + 1) % BG_COLORS.length)}
             />
          </div>
        </div>

        <textarea
          autoFocus
          placeholder="Durum yazın"
          className="bg-transparent text-white text-3xl md:text-5xl text-center outline-none w-full resize-none placeholder:text-white/50 font-medium"
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
          rows={3}
        />

        <div className="absolute bottom-8 right-8">
           <button
            onClick={handleAddStatus}
            disabled={!statusText.trim()}
            className="w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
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
            if (myStatuses.length > 0) {
              setActiveStory({ status: myStatuses[myStatuses.length - 1], user: currentUser });
            } else {
              setIsAdding(true);
            }
          }}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50'}`}>
              {currentUser?.avatar}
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
              {myStatuses.length > 0 ? 'Bugün güncellendi' : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm uppercase">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
            const userStatuses = statuses.filter(s => s.userId === user.id);
            if (userStatuses.length === 0) return null;
            const lastStatus = userStatuses[userStatuses.length - 1];

            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => setActiveStory({ status: lastStatus, user })}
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

          {/* Mocked others if none exist in reality yet */}
          {statuses.filter(s => s.userId !== currentUser?.id).length === 0 && (
            <div className="p-8 text-center text-wa-gray text-sm italic">
               Henüz bir güncelleme yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-100 transition-colors"
          onClick={() => setIsAdding(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform">
          <Camera size={24} />
        </div>
      </div>

      {activeStory && (
        <StoryViewer
          status={activeStory.status}
          user={activeStory.user}
          onClose={() => setActiveStory(null)}
        />
      )}
    </div>
  );
}
