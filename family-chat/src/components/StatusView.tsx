'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#53bdeb'];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatusUpdate } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [text, setText] = useState('');
  const [color, setColor] = useState(COLORS[0]);

  const handleAdd = () => {
    if (text.trim()) {
      addStatusUpdate(text, color);
      setText('');
      setIsAdding(false);
    }
  };

  const myStatuses = statusUpdates.filter(s => s.userId === currentUser?.id);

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
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => setIsAdding(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200 opacity-50'}`}>
               <div className={`w-full h-full rounded-full flex items-center justify-center ${myStatuses.length > 0 ? '' : ''}`} style={myStatuses.length > 0 ? {backgroundColor: myStatuses[0].backgroundColor} : {}}>
                  {currentUser?.avatar}
               </div>
            </div>
            {myStatuses.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatuses.length > 0 ? format(myStatuses[0].timestamp, 'HH:mm', { locale: tr }) : 'Durum güncellemesi eklemek için dokunun'}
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

      {/* Add Status Overlay */}
      {isAdding && (
        <div className="absolute inset-0 z-30 flex flex-col" style={{ backgroundColor: color }}>
          <div className="p-4 flex justify-between items-center text-white">
             <X className="cursor-pointer" onClick={() => setIsAdding(false)} />
             <div className="flex gap-4">
                {COLORS.map(c => (
                  <div
                    key={c}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer ${color === c ? 'border-white' : 'border-transparent'}`}
                    style={{ backgroundColor: c }}
                    onClick={() => setColor(c)}
                  />
                ))}
             </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              className="bg-transparent text-white text-3xl text-center outline-none w-full placeholder:text-white/50"
              placeholder="Bir durum yazın..."
              autoFocus
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <div className="p-8 flex justify-end">
            <div
              className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer"
              onClick={handleAdd}
            >
              <Send size={24} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
