'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Type, X, Send } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#667781'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [showAddStatus, setShowAddStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [activeBg, setActiveBg] = useState(BG_COLORS[0]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatusUpdate(statusText, activeBg);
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

        {statusUpdates.length > 0 && (
           <>
            <div className="p-4 text-wa-teal font-medium text-sm uppercase">BENİM DURUMUM</div>
            <div className="bg-white">
              {statusUpdates.map(status => (
                <div key={status.id} className="p-3 flex items-center gap-4 border-b border-wa-bg/50">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-[8px] text-white p-1 overflow-hidden"
                    style={{ backgroundColor: status.bgColor }}
                  >
                    {status.text}
                  </div>
                  <div>
                    <p className="font-medium">Sen</p>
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
      {!showAddStatus && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-3">
          <div
            onClick={() => setShowAddStatus(true)}
            className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200"
          >
            <Type size={20} />
          </div>
          <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal">
            <Camera size={24} />
          </div>
        </div>
      )}

      {/* Add Status Overlay */}
      {showAddStatus && (
        <div
          className="absolute inset-0 z-50 flex flex-col items-center justify-center p-8 transition-colors duration-500"
          style={{ backgroundColor: activeBg }}
        >
          <button
            onClick={() => setShowAddStatus(false)}
            className="absolute top-8 left-8 text-white/80 hover:text-white"
          >
            <X size={32} />
          </button>

          <div className="absolute top-8 right-8 flex gap-4">
             {BG_COLORS.map(color => (
               <button
                key={color}
                onClick={() => setActiveBg(color)}
                className={`w-6 h-6 rounded-full border-2 ${activeBg === color ? 'border-white' : 'border-transparent'}`}
                style={{ backgroundColor: color }}
               />
             ))}
          </div>

          <textarea
            placeholder="Durumunuzu yazın"
            className="bg-transparent border-none outline-none text-white text-4xl text-center placeholder:text-white/50 w-full resize-none max-w-lg"
            rows={4}
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
            autoFocus
          />

          <button
            onClick={handleAddStatus}
            className="absolute bottom-8 right-8 w-16 h-16 bg-wa-green text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-wa-teal transition-colors"
          >
            <Send size={28} />
          </button>
        </div>
      )}
    </div>
  );
}
