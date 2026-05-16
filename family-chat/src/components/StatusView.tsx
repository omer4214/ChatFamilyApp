'use client';

import React from 'react';
import { Camera, Plus } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { currentUser } = useChat();

  const statuses = [
    { id: 1, name: 'Annem ❤️', time: '10:45', avatar: '👩', image: '🏠' },
    { id: 2, name: 'Babam', time: '08:20', avatar: '👨', image: '🚗' },
    { id: 3, name: 'Canım Kardeşim', time: 'Dün 23:15', avatar: '👧', image: '🍦' },
  ];

  return (
    <div className="flex-1 bg-white flex flex-col h-full">
      <div className="h-[60px] bg-wa-sidebar-header flex items-center px-4 shrink-0 border-b border-wa-border/50">
        <h2 className="text-xl font-bold">Durum</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* My Status */}
        <div className="flex items-center gap-4 cursor-pointer">
          <div className="relative">
            <div className="w-14 h-14 bg-gray-200 rounded-full flex items-center justify-center text-2xl">
              {currentUser?.avatar}
            </div>
            <div className="absolute bottom-0 right-0 bg-wa-green text-white rounded-full p-0.5 border-2 border-white">
              <Plus size={16} />
            </div>
          </div>
          <div>
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        {/* Recent Updates */}
        <div>
          <h3 className="text-wa-teal font-medium text-sm mb-4 uppercase tracking-wider">Görülen güncellemeler</h3>
          <div className="space-y-4">
            {statuses.map((status) => (
              <div key={status.id} className="flex items-center gap-4 cursor-pointer group">
                <div className="w-14 h-14 rounded-full border-2 border-wa-border p-0.5 flex items-center justify-center relative">
                    <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center text-2xl">
                        {status.avatar}
                    </div>
                </div>
                <div className="flex-1 border-b border-wa-border/50 pb-4 group-last:border-0">
                  <div className="font-medium">{status.name}</div>
                  <div className="text-sm text-wa-gray">{status.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button Mockup */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
         <div className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer">
            <Camera size={20} />
         </div>
         <div className="w-14 h-14 bg-wa-green text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer">
            <Plus size={24} />
         </div>
      </div>
    </div>
  );
}
