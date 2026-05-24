'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft } from 'lucide-react';

export default function StatusView() {
  const { users, setView } = useChat();
  const familyMembers = users.filter(u => !u.isGroup);

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="h-[110px] bg-wa-teal-dark flex items-end px-6 pb-4 shrink-0 gap-6 text-white">
        <button onClick={() => setView('chats')} className="cursor-pointer mb-0.5">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-medium">Durum</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex items-center p-3 mb-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl relative">
            👤
            <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full w-5 h-5 flex items-center justify-center text-xs border-2 border-white">
              +
            </div>
          </div>
          <div className="ml-4">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        <div className="text-wa-teal font-medium text-sm px-3 py-4 uppercase">Son güncellemeler</div>

        {familyMembers.map(user => (
          <div key={user.id} className="flex items-center p-3 hover:bg-wa-bg cursor-pointer border-b border-wa-border/30">
            <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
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
