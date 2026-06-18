'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Check } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#667781'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(BG_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, bgColor);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  if (isAddingStatus) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center p-8 transition-colors duration-300"
        style={{ backgroundColor: bgColor }}
      >
        <div className="absolute top-6 left-6 flex gap-4 text-white">
          <X className="cursor-pointer" onClick={() => setIsAddingStatus(false)} />
        </div>
        <div className="absolute top-6 right-6 flex gap-6 text-white">
          <Type className="cursor-pointer" onClick={() => {
            const nextIdx = (BG_COLORS.indexOf(bgColor) + 1) % BG_COLORS.length;
            setBgColor(BG_COLORS[nextIdx]);
          }} />
        </div>

        <textarea
          autoFocus
          className="bg-transparent text-white text-3xl text-center outline-none w-full resize-none placeholder-white/50"
          placeholder="Durumunuzu yazın"
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
        />

        <button
          onClick={handleAddStatus}
          className="absolute bottom-10 right-10 w-14 h-14 bg-wa-green text-white rounded-full shadow-xl flex items-center justify-center"
        >
          <Check size={28} />
        </button>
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
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer" onClick={() => setIsAddingStatus(true)}>
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</p>
          </div>
        </div>

        {statusUpdates.length > 0 && (
           <div className="bg-white p-3 flex flex-col gap-2 border-t border-wa-bg/50">
              <p className="text-wa-teal text-xs font-medium px-1">SON GÜNCELLEMELERİNİZ</p>
              {statusUpdates.map(s => (
                <div key={s.id} className="flex items-center gap-4">
                   <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-[8px] text-white overflow-hidden p-1"
                    style={{ backgroundColor: s.backgroundColor }}
                   >
                     {s.text}
                   </div>
                   <div>
                     <p className="font-medium text-sm truncate max-w-[200px]">{s.text}</p>
                     <p className="text-xs text-wa-gray">{formatDistanceToNow(s.timestamp, { addSuffix: true, locale: tr })}</p>
                   </div>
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
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer"
          onClick={() => setIsAddingStatus(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
