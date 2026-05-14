'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';
import { Plus } from 'lucide-react';

export default function StatusView() {
  const { users } = useChat();

  const mockStatuses = [
    { userId: '1', time: '12:45', content: '📸 Piknikten bir kare!' },
    { userId: '3', time: '09:12', content: 'Günaydın herkese ☀️' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-white">
      <div className="h-[110px] bg-wa-sidebar-header p-6 flex items-center justify-between">
         <h1 className="text-2xl font-bold text-gray-800">Durum</h1>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg p-4 space-y-4">
        {/* My Status */}
        <div className="bg-white p-3 flex items-center gap-4 rounded-lg shadow-sm cursor-pointer">
           <div className="relative">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">👤</div>
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full border-2 border-white p-0.5">
                <Plus size={14} className="text-white" />
              </div>
           </div>
           <div>
              <div className="font-medium">Durumum</div>
              <div className="text-xs text-wa-gray">Durum güncellemesi eklemek için tıklayın</div>
           </div>
        </div>

        <div className="text-wa-teal font-medium text-sm px-2 uppercase py-2">Son Güncellemeler</div>

        {mockStatuses.map((status) => {
          const user = users.find(u => u.id === status.userId);
          return (
            <div key={status.userId} className="bg-white p-3 flex items-center gap-4 rounded-lg shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
               <div className="w-12 h-12 border-2 border-wa-green rounded-full p-0.5">
                 <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user?.avatar}
                 </div>
               </div>
               <div>
                  <div className="font-medium">{user?.name}</div>
                  <div className="text-xs text-wa-gray">{status.time}</div>
               </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
