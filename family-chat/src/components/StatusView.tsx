'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { users } = useChat();
  const statuses = users.filter(u => !u.isGroup).map(u => ({
    ...u,
    time: 'Bugün 12:45',
  }));

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 bg-wa-sidebar-header flex items-center justify-between">
        <h2 className="text-xl font-bold">Durum</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 flex items-center hover:bg-wa-bg cursor-pointer">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
            👤
          </div>
          <div className="ml-4">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        <div className="px-4 py-3 text-wa-teal text-sm font-medium uppercase">
          Son Güncellemeler
        </div>

        {statuses.map((status) => (
          <div key={status.id} className="p-4 flex items-center hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
              {status.avatar}
            </div>
            <div className="ml-4">
              <div className="font-medium">{status.name}</div>
              <div className="text-sm text-wa-gray">{status.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
