'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['bg-pink-500', 'bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500', 'bg-red-500'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [showAddStatus, setShowAddStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setShowAddStatus(false);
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
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer" onClick={() => setShowAddStatus(true)}>
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl overflow-hidden border-2 border-wa-green p-0.5">
               {statuses.length > 0 ? (
                 <div className={`w-full h-full rounded-full ${statuses[0].bgColor} flex items-center justify-center text-[10px] p-1 text-white text-center leading-tight overflow-hidden`}>
                   {statuses[0].text}
                 </div>
               ) : (
                 <span className="opacity-50">{currentUser?.avatar}</span>
               )}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {statuses.length > 0
                ? format(statuses[0].timestamp, 'HH:mm', { locale: tr })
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
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-100"
          onClick={() => setShowAddStatus(true)}
        >
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>

      {/* Add Status Overlay */}
      {showAddStatus && (
        <div className={`absolute inset-0 ${bgColor} z-50 flex flex-col p-6 transition-all duration-300`}>
          <div className="flex justify-between items-center text-white mb-12">
            <X className="cursor-pointer" onClick={() => setShowAddStatus(false)} />
            <div className="flex gap-4">
              {BG_COLORS.map(color => (
                <button
                  key={color}
                  className={`w-6 h-6 rounded-full border-2 ${color === bgColor ? 'border-white' : 'border-transparent'} ${color}`}
                  onClick={() => setBgColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <textarea
              autoFocus
              className="bg-transparent border-none outline-none text-white text-3xl text-center w-full placeholder:text-white/50 resize-none"
              placeholder="Bir durum yazın..."
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              rows={4}
            />
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleAddStatus}
              className="w-14 h-14 bg-wa-green text-white rounded-full flex items-center justify-center shadow-xl"
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
