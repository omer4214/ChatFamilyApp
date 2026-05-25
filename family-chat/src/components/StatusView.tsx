'use client';

import React from 'react';
import { ArrowLeft, Plus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { setView, users, currentUser } = useChat();

  return (
    <div className="flex flex-col h-full bg-[#f0f2f5]">
      {/* Header */}
      <div className="h-[108px] bg-[#008069] flex items-end p-4 shrink-0">
        <div className="flex items-center gap-6 text-white mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* My Status */}
        <div className="bg-white flex items-center p-4 cursor-pointer hover:bg-gray-50 mb-2">
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-[#00a884] rounded-full p-0.5 border-2 border-white">
              <Plus size={14} className="text-white" />
            </div>
          </div>
          <div className="ml-4">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-gray-500">Durum güncellemesi eklemek için dokun</div>
          </div>
        </div>

        <div className="px-4 py-3 text-[#008069] text-sm font-medium uppercase">
          Son Güncellemeler
        </div>

        {/* Other Statuses (Mock) */}
        {users.filter(u => !u.isGroup).map((user) => (
          <div key={user.id} className="bg-white flex items-center p-4 cursor-pointer hover:bg-gray-50 border-b border-gray-100">
            <div className="p-0.5 rounded-full border-2 border-[#00a884]">
              <div className="w-11 h-11 bg-gray-200 rounded-full flex items-center justify-center text-2xl border-2 border-white">
                {user.avatar}
              </div>
            </div>
            <div className="ml-4">
              <div className="font-medium">{user.name}</div>
              <div className="text-sm text-gray-500">Bugün 10:45</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
