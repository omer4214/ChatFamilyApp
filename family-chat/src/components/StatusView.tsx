'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

const mockStatuses = [
  { id: '1', name: 'Annem ❤️', time: '10:45', avatar: '👩' },
  { id: '3', name: 'Canım Kardeşim', time: '09:12', avatar: '👧' },
  { id: '4', name: 'Ablam', time: 'Dün 23:30', avatar: '👩‍🦰' },
];

export default function StatusView() {
  const { currentUser } = useChat();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="h-[60px] bg-wa-sidebar-header flex items-center px-4 shrink-0">
        <h1 className="text-xl font-bold">Durum</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* My Status */}
        <div className="flex items-center p-4 hover:bg-wa-bg cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full p-0.5 border-2 border-white">
              <Plus size={14} strokeWidth={3} />
            </div>
          </div>
          <div className="ml-4">
            <div className="font-medium text-[16px]">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için tıklayın</div>
          </div>
        </div>

        <div className="bg-wa-bg px-4 py-3 text-wa-teal text-sm font-medium uppercase tracking-wide">
          Görülen güncellemeler
        </div>

        {mockStatuses.map((status) => (
          <div key={status.id} className="flex items-center p-4 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
            <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5 flex items-center justify-center">
               <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                {status.avatar}
               </div>
            </div>
            <div className="ml-4">
              <div className="font-medium text-[16px]">{status.name}</div>
              <div className="text-sm text-wa-gray">{status.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
