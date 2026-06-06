'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, Send, X } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const STATUS_COLORS = [
  'bg-pink-500',
  'bg-purple-500',
  'bg-blue-500',
  'bg-green-500',
  'bg-yellow-500',
  'bg-orange-500',
  'bg-red-500',
  'bg-wa-teal',
];

export default function StatusView() {
  const { setView, currentUser, statusUpdates, addStatus } = useChat();
  const [showStatusInput, setShowStatusInput] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [colorIndex, setColorIndex] = useState(0);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, STATUS_COLORS[colorIndex]);
      setStatusText('');
      setShowStatusInput(false);
    }
  };

  const myStatusUpdates = statusUpdates.filter(s => s.userId === currentUser?.id);
  const otherStatusUpdates = statusUpdates.filter(s => s.userId !== currentUser?.id);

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
          onClick={() => setShowStatusInput(true)}
        >
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {myStatusUpdates.length > 0 ? (
                <div className={`w-full h-full rounded-full flex items-center justify-center text-[10px] p-1 text-center text-white ${myStatusUpdates[0].color}`}>
                  {myStatusUpdates[0].text}
                </div>
              ) : currentUser?.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatusUpdates.length > 0
                ? formatDistanceToNow(myStatusUpdates[0].timestamp, { addSuffix: true, locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm uppercase tracking-wider">Güncellemeler</div>

        {/* Real Status Updates */}
        <div className="bg-white">
          {otherStatusUpdates.length > 0 ? (
            otherStatusUpdates.map((status) => (
              <div key={status.id} className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50">
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className={`w-full h-full rounded-full flex items-center justify-center text-[10px] p-1 text-center text-white ${status.color}`}>
                    {status.text}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{status.userName}</p>
                  <p className="text-sm text-wa-gray">
                    {formatDistanceToNow(status.timestamp, { addSuffix: true, locale: tr })}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-wa-gray text-sm">
              Henüz yeni bir güncelleme yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-50"
          onClick={() => setShowStatusInput(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:scale-105 transition-transform">
          <Camera size={24} />
        </div>
      </div>

      {/* Status Input Overlay */}
      {showStatusInput && (
        <div className={`absolute inset-0 z-50 ${STATUS_COLORS[colorIndex]} flex flex-col p-6`}>
          <div className="flex justify-between items-center text-white">
            <X className="cursor-pointer" onClick={() => setShowStatusInput(false)} />
            <div className="flex gap-6">
              <div
                className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center cursor-pointer"
                onClick={() => setColorIndex((prev) => (prev + 1) % STATUS_COLORS.length)}
              >
                <div className="w-4 h-4 rounded-full bg-white/30" />
              </div>
              <Send className="cursor-pointer" onClick={handleAddStatus} />
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <textarea
              className="bg-transparent border-none outline-none text-white text-3xl text-center w-full resize-none placeholder:text-white/50"
              placeholder="Bir durum yazın..."
              autoFocus
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleAddStatus())}
            />
          </div>
        </div>
      )}
    </div>
  );
}
