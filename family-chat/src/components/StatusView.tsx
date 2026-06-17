'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['bg-purple-500', 'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [selectedBg, setSelectedBg] = useState(BG_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, selectedBg);
      setStatusText('');
      setIsAdding(false);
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
          onClick={() => setIsAdding(true)}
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

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Status List */}
        <div className="bg-white">
          {statuses.map((status) => {
            const user = users.find(u => u.id === status.userId) || (status.userId === currentUser?.id ? currentUser : null);
            return (
              <div key={status.id} className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50 group">
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5 shrink-0">
                  <div className={`w-full h-full rounded-full flex items-center justify-center text-[8px] text-white p-1 text-center leading-tight overflow-hidden ${status.bgColor}`}>
                    {status.text}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium truncate">{user?.name || 'Bilinmeyen Kullanıcı'}</p>
                  <p className="text-sm text-wa-gray">
                    {format(status.timestamp, 'HH:mm', { locale: tr })}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Mocked Others if empty */}
          {statuses.length === 0 && users.filter(u => !u.isGroup).map((user) => (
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
      {!isAdding && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-3">
          <div
            className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
            onClick={() => setIsAdding(true)}
          >
            <Plus size={20} />
          </div>
          <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
            <Camera size={24} />
          </div>
        </div>
      )}

      {/* Add Status Overlay */}
      {isAdding && (
        <div className={`absolute inset-0 z-50 flex flex-col ${selectedBg} animate-in fade-in`}>
          <div className="p-4 flex justify-between text-white">
            <X className="cursor-pointer" onClick={() => setIsAdding(false)} />
            <div className="flex gap-4">
              <div className="flex gap-2">
                {BG_COLORS.map(bg => (
                  <div
                    key={bg}
                    className={`w-6 h-6 rounded-full border-2 border-white cursor-pointer ${bg} ${selectedBg === bg ? 'scale-125' : ''}`}
                    onClick={() => setSelectedBg(bg)}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              className="bg-transparent text-white text-3xl text-center outline-none w-full placeholder:text-white/50 resize-none"
              placeholder="Bir durum yazın..."
              autoFocus
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              rows={5}
            />
          </div>
          <div className="p-6 flex justify-end">
            <div
              className={`w-14 h-14 bg-wa-green rounded-full flex items-center justify-center text-white shadow-xl cursor-pointer ${!statusText.trim() ? 'opacity-50' : ''}`}
              onClick={handleAddStatus}
            >
              <Send size={24} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
