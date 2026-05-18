'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { currentUser } = useChat();

  const statuses = [
    { id: '1', name: 'Annem ❤️', time: '10:24', avatar: '👩' },
    { id: '2', name: 'Babam', time: '08:45', avatar: '👨' },
    { id: '3', name: 'Canım Kardeşim', time: 'Dün 23:15', avatar: '👧' },
  ];

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer">
        <div className="relative">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full p-0.5 border-2 border-white">
            <Plus size={14} />
          </div>
        </div>
        <div>
          <div className="font-medium text-[17px]">Durumum</div>
          <div className="text-wa-gray text-sm">Durum güncellemesi eklemek için tıklayın</div>
        </div>
      </div>

      <div className="bg-wa-bg px-8 py-3 text-wa-teal font-medium text-sm uppercase">
        Son Güncellemeler
      </div>

      {statuses.map((s) => (
        <div key={s.id} className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
          <div className="w-12 h-12 p-[2px] border-2 border-wa-green rounded-full">
            <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {s.avatar}
            </div>
          </div>
          <div className="flex-1">
            <div className="font-medium text-[17px]">{s.name}</div>
            <div className="text-wa-gray text-sm">{s.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
