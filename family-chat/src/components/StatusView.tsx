'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      {isAddingStatus && (
        <div className="absolute inset-0 z-30 bg-wa-teal flex flex-col items-center justify-center p-8">
           <div className="absolute top-4 left-4">
              <X className="text-white cursor-pointer" onClick={() => setIsAddingStatus(false)} />
           </div>
           <textarea
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              placeholder="Bir durum yazın..."
              className="bg-transparent text-white text-3xl text-center outline-none w-full resize-none placeholder:text-white/50"
              autoFocus
              maxLength={150}
           />
           <div className="absolute bottom-6 right-6">
              <div
                onClick={handleAddStatus}
                className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-green/90"
              >
                <Send size={24} />
              </div>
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
          onClick={() => setIsAddingStatus(true)}
        >
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl opacity-50">
              {currentUser?.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {statusUpdates.find(s => s.userId === currentUser?.id)
                ? statusUpdates.find(s => s.userId === currentUser?.id)?.text
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
          {statusUpdates.find(s => s.userId === currentUser?.id) && (
            <span className="text-[10px] text-wa-gray">
              {format(statusUpdates.find(s => s.userId === currentUser?.id)!.timestamp, 'HH:mm', { locale: tr })}
            </span>
          )}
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
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
          onClick={() => setIsAddingStatus(true)}
        >
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
