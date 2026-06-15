'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['bg-purple-500', 'bg-pink-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500', 'bg-red-500'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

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
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {statusUpdates.length > 0
                ? format(statusUpdates[0].timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        {statusUpdates.length > 0 && (
          <>
            <div className="p-4 text-wa-teal font-medium text-sm">BENİM DURUMUM</div>
            <div className="bg-white">
              {statusUpdates.map(status => (
                <div key={status.id} className="p-3 flex items-center gap-4 border-b border-wa-bg/50">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-[10px] text-white p-1 text-center overflow-hidden ${status.backgroundColor}`}>
                    {status.text}
                  </div>
                  <div>
                    <p className="font-medium truncate max-w-[200px]">{status.text}</p>
                    <p className="text-sm text-wa-gray">{format(status.timestamp, 'HH:mm', { locale: tr })}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status (Mocked) */}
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
        <div className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer" onClick={() => setIsAddingStatus(true)}>
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>

      {/* Add Status Modal-like Overlay */}
      {isAddingStatus && (
        <div className={`absolute inset-0 z-50 flex flex-col items-center justify-center p-6 text-white transition-colors duration-500 ${bgColor}`}>
          <button className="absolute top-6 left-6" onClick={() => setIsAddingStatus(false)}>
            <X size={30} />
          </button>

          <div className="flex-1 flex items-center justify-center w-full max-w-md">
            <textarea
              className="bg-transparent w-full text-center text-3xl font-medium outline-none placeholder:text-white/50 resize-none"
              placeholder="Bir durum yazın..."
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              autoFocus
            />
          </div>

          <div className="w-full flex items-center justify-between mt-auto">
            <div className="flex gap-3">
              {BG_COLORS.map(color => (
                <div
                  key={color}
                  className={`w-8 h-8 rounded-full border-2 border-white cursor-pointer ${color} ${bgColor === color ? 'scale-125' : ''}`}
                  onClick={() => setBgColor(color)}
                />
              ))}
            </div>
            <button
              className="bg-wa-green p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
              onClick={handleAddStatus}
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
