'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { users, currentUser } = useChat();

  return (
    <div className="flex-1 overflow-y-auto bg-white">
      <div className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer">
        <div className="relative">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-wa-green rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold">
            +
          </div>
        </div>
        <div>
          <div className="font-medium">Durumum</div>
          <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
        </div>
      </div>

      <div className="bg-wa-bg px-4 py-2 text-wa-teal text-xs font-bold uppercase tracking-wider">
        Son Güncellemeler
      </div>

      {users.filter(u => !u.isGroup).map((user) => (
        <div key={user.id} className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
          <div className="w-12 h-12 border-2 border-wa-green p-0.5 rounded-full">
             <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                {user.avatar}
             </div>
          </div>
          <div>
            <div className="font-medium">{user.name}</div>
            <div className="text-sm text-wa-gray">Bugün 10:45</div>
          </div>
        </div>
      ))}
    </div>
  );
}
