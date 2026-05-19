'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';
import { MoreVertical, Plus } from 'lucide-react';

export default function StatusView() {
  const { users, currentUser } = useChat();

  return (
    <div className="flex-1 flex flex-col h-full bg-white border-r border-wa-border">
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <h1 className="text-xl font-bold">Durum</h1>
        <div className="flex gap-6 text-wa-gray">
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* My Status */}
        <div className="p-4 flex items-center hover:bg-wa-bg cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-wa-bg rounded-full flex items-center justify-center text-2xl grayscale opacity-50">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              <Plus size={14} />
            </div>
          </div>
          <div className="ml-4">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        <div className="bg-wa-bg px-4 py-3 text-wa-teal font-medium text-sm">
          GÖRÜLEN GÜNCELLEMELER
        </div>

        {users.filter(u => !u.isGroup).map((user) => (
          <div key={user.id} className="p-4 flex items-center hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
            <div className="p-[2px] rounded-full border-2 border-wa-green">
                <div className="w-11 h-11 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                {user.avatar}
                </div>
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
