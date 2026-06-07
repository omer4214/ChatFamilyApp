'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#667781', '#9c27b0', '#e91e63'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [showStatusCreator, setShowStatusCreator] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [activeBg, setActiveBg] = useState(BG_COLORS[0]);

  const handlePostStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, activeBg);
      setStatusText('');
      setShowStatusCreator(false);
    }
  };

  const myStatusUpdates = statuses.filter(s => s.userId === currentUser?.id);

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
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer">
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatusUpdates.length > 0 ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200 opacity-50'}`}>
              {myStatusUpdates.length > 0 ? (
                <div className="w-full h-full rounded-full flex items-center justify-center text-sm overflow-hidden" style={{ backgroundColor: myStatusUpdates[0].bgColor }}>
                  {myStatusUpdates[0].text.substring(0, 10)}...
                </div>
              ) : currentUser?.avatar}
            </div>
            {myStatusUpdates.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray truncate">
              {myStatusUpdates.length > 0
                ? format(myStatusUpdates[0].timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status (Mocked) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup).map((user) => (
            <div key={user.id} className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50">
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
      <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
        <div
          onClick={() => setShowStatusCreator(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200 transition-colors"
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>

      {/* Status Creator Overlay */}
      {showStatusCreator && (
        <div className="absolute inset-0 z-50 flex flex-col transition-all duration-300" style={{ backgroundColor: activeBg }}>
          <div className="p-4 flex justify-between items-center text-white">
            <button onClick={() => setShowStatusCreator(false)}><X size={24} /></button>
            <div className="flex gap-4">
              <button onClick={() => setActiveBg(BG_COLORS[(BG_COLORS.indexOf(activeBg) + 1) % BG_COLORS.length])}>
                🎨
              </button>
              <button
                onClick={handlePostStatus}
                className="bg-wa-green p-2 rounded-full shadow-lg"
              >
                <Send size={20} />
              </button>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              className="bg-transparent text-white text-3xl text-center outline-none w-full resize-none placeholder:text-white/50"
              placeholder="Bir durum yazın"
              autoFocus
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
