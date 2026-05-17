'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { users } = useChat();

  // Exclude groups from status view
  const individualUsers = users.filter(u => !u.isGroup);

  return (
    <div className="flex-1 bg-white overflow-y-auto">
      <div className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer">
        <div className="relative">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
            👤
          </div>
          <div className="absolute bottom-0 right-0 w-4 h-4 bg-wa-green rounded-full border-2 border-white flex items-center justify-center text-[10px] text-white">
            +
          </div>
        </div>
        <div>
          <div className="font-medium text-gray-800">Durumum</div>
          <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için tıklayın</div>
        </div>
      </div>

      <div className="px-4 py-3 text-sm text-wa-teal font-medium bg-wa-bg/50">
        GÜNCELLEMELER
      </div>

      {individualUsers.map((user) => (
        <div key={user.id} className="p-4 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
            {user.avatar}
          </div>
          <div>
            <div className="font-medium text-gray-800">{user.name}</div>
            <div className="text-sm text-wa-gray">Bugün 12:45</div>
          </div>
        </div>
      ))}
    </div>
  );
}
