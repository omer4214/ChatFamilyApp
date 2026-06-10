'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Send, X } from 'lucide-react';

const COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#ff5252', '#7c4dff'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [statusColor, setStatusColor] = useState(COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, statusColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  if (isAddingStatus) {
    return (
      <div className="flex flex-col h-full" style={{ backgroundColor: statusColor }}>
        <div className="p-4 flex justify-between items-center">
          <X className="text-white cursor-pointer" onClick={() => setIsAddingStatus(false)} />
          <div className="flex gap-4">
             <button
                onClick={() => setStatusColor(COLORS[(COLORS.indexOf(statusColor) + 1) % COLORS.length])}
                className="w-8 h-8 rounded-full border-2 border-white"
             ></button>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center p-8 text-center">
          <textarea
            autoFocus
            placeholder="Bir durum yazın"
            className="bg-transparent text-white text-3xl font-medium outline-none w-full resize-none placeholder:text-white/50 text-center"
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
          />
        </div>
        <div className="p-6 flex justify-end">
          <button
            onClick={handleAddStatus}
            className="w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-lg hover:bg-wa-teal transition-colors"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer" onClick={() => setIsAddingStatus(true)}>
          <div className="relative">
            {statusUpdates.some(s => s.userId === currentUser?.id) ? (
              <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                  {currentUser?.avatar}
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl opacity-50">
                  {currentUser?.avatar}
                </div>
                <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                  <Plus size={14} strokeWidth={3} />
                </div>
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {statusUpdates.filter(s => s.userId === currentUser?.id).length > 0
                ? 'Son güncelleme az önce'
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Status Lists */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => (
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
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer">
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
