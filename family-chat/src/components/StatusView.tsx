'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';
import { MoreVertical, Plus } from 'lucide-react';

export default function StatusView() {
  const { users, currentUser } = useChat();

  return (
    <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 shrink-0">
        <h1 className="text-xl font-bold text-gray-800">Durum</h1>
        <div className="flex gap-6 text-wa-gray">
          <Plus size={20} className="cursor-pointer" title="Durum ekle" />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* My Status */}
        <div className="flex items-center p-4 hover:bg-wa-bg cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl grayscale opacity-50">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-wa-green text-white rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
              <Plus size={14} />
            </div>
          </div>
          <div className="ml-4 flex-1">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için tıklayın</div>
          </div>
        </div>

        <div className="bg-wa-bg px-4 py-2 text-sm text-wa-teal font-medium uppercase tracking-wider">
          Son Güncellemeler
        </div>

        {/* Contacts Status */}
        {users.filter(u => !u.isGroup).map((user) => (
          <div key={user.id} className="flex items-center p-4 hover:bg-wa-bg cursor-pointer border-b border-wa-border/50">
            <div className="w-12 h-12 border-2 border-wa-green p-0.5 rounded-full shrink-0">
              <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                {user.avatar}
              </div>
            </div>
            <div className="ml-4 flex-1">
              <div className="font-medium">{user.name}</div>
              <div className="text-sm text-wa-gray">Bugün 10:45</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
