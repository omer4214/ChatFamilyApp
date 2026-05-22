'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { users, currentUser } = useChat();

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-4 bg-wa-sidebar-header border-b border-wa-border">
        <h1 className="text-xl font-bold">Durum</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* My Status */}
        <div className="flex items-center p-3 hover:bg-wa-bg cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full p-0.5 border-2 border-white">
              <Plus size={12} />
            </div>
          </div>
          <div className="ml-4">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        <div className="px-4 py-3 text-wa-teal text-sm font-medium uppercase tracking-wider">
          Son Güncellemeler
        </div>

        {users.filter(u => !u.isGroup).map((user) => (
          <div key={user.id} className="flex items-center p-3 hover:bg-wa-bg cursor-pointer">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-wa-green p-0.5">
              {user.avatar}
            </div>
            <div className="ml-4">
              <div className="font-medium">{user.name}</div>
              <div className="text-sm text-wa-gray">Bugün 10:45</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
