'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const COLORS = ['bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-red-500', 'bg-yellow-500', 'bg-pink-500'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [showAddStatus, setShowAddStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [activeColor, setActiveColor] = useState(COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, activeColor);
      setStatusText('');
      setShowAddStatus(false);
    }
  };

  if (showAddStatus) {
    return (
      <div className={`flex flex-col h-full ${activeColor} text-white p-6 transition-colors duration-300`}>
        <div className="flex justify-between items-center mb-12">
          <button onClick={() => setShowAddStatus(false)} aria-label="Kapat">
            <X size={28} />
          </button>
          <div className="flex gap-4">
            {COLORS.map(c => (
              <button
                key={c}
                onClick={() => setActiveColor(c)}
                className={`w-6 h-6 rounded-full border-2 ${c === activeColor ? 'border-white' : 'border-transparent'}`}
              />
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <textarea
            autoFocus
            placeholder="Bir durum yaz..."
            className="bg-transparent text-center text-3xl font-medium outline-none w-full placeholder:text-white/50 resize-none"
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
          />
        </div>

        <div className="flex justify-end mt-4">
           <button
            onClick={handleAddStatus}
            className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors"
            aria-label="Durumu Paylaş"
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
          <button onClick={() => setView('chats')} aria-label="Geri">
            <ArrowLeft className="cursor-pointer" />
          </button>
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div className="bg-white p-3 flex flex-col gap-1">
          <div
            className="flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
            onClick={() => setShowAddStatus(true)}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl opacity-50">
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

          {statusUpdates.filter(s => s.userId === currentUser?.id).map(status => (
            <div key={status.id} className="ml-16 py-2 border-t border-wa-bg flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${status.color} flex items-center justify-center text-[10px] text-white p-1 overflow-hidden`}>
                    {status.text.substring(0, 10)}...
                  </div>
                  <span className="text-xs text-wa-gray">
                    {formatDistanceToNow(status.timestamp, { addSuffix: true, locale: tr })}
                  </span>
               </div>
            </div>
          ))}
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
        <button
          onClick={() => setShowAddStatus(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
          aria-label="Yeni metin durumu"
        >
          <Plus size={20} />
        </button>
        <button className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer" aria-label="Yeni fotoğraf durumu">
          <Camera size={24} />
        </button>
      </div>
    </div>
  );
}
