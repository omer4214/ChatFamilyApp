'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const STATUS_COLORS = [
  'bg-pink-500',
  'bg-purple-500',
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-wa-teal-dark',
  'bg-gray-800'
];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate, setActiveChat } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [selectedColor, setSelectedColor] = useState(STATUS_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, selectedColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  if (isAddingStatus) {
    return (
      <div className={`flex flex-col h-full ${selectedColor} text-white p-6 relative`}>
        <div className="flex justify-between items-center mb-10">
          <X className="cursor-pointer" onClick={() => setIsAddingStatus(false)} />
          <div className="flex gap-4">
             {STATUS_COLORS.map(color => (
               <button
                 key={color}
                 onClick={() => setSelectedColor(color)}
                 className={`w-6 h-6 rounded-full border-2 ${color === selectedColor ? 'border-white' : 'border-transparent'} ${color}`}
               />
             ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <textarea
            className="bg-transparent border-none outline-none text-3xl text-center w-full placeholder:text-white/50 resize-none"
            placeholder="Durumunuzu yazın..."
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
            autoFocus
          />
        </div>

        <button
          onClick={handleAddStatus}
          className="absolute bottom-10 right-10 w-16 h-16 bg-wa-green rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
        >
          <Send size={28} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => { setView('chats'); if (window.innerWidth < 768) setActiveChat(null); }} />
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
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</p>
          </div>
        </div>

        {statusUpdates.filter(s => s.userId === currentUser?.id).length > 0 && (
          <div className="bg-white border-t border-wa-bg">
            {statusUpdates.filter(s => s.userId === currentUser?.id).map(status => (
              <div key={status.id} className="p-3 pl-20 flex items-center gap-4 border-b border-wa-bg/50">
                <div className={`p-2 rounded text-xs text-white ${status.backgroundColor}`}>
                  {status.text.substring(0, 20)}{status.text.length > 20 ? '...' : ''}
                </div>
                <p className="text-xs text-wa-gray italic">{format(status.timestamp, 'HH:mm', { locale: tr })}</p>
              </div>
            ))}
          </div>
        )}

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
      <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-30">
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
