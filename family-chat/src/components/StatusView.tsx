'use client';

import React from 'react';
import { Camera, CircleDashed, ArrowLeft } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function StatusView() {
  const { setView } = useChat();

  return (
    <div className="flex-1 flex flex-col bg-white overflow-hidden">
      <div className="h-[110px] bg-wa-teal text-white flex flex-col justify-end p-6 gap-6 shrink-0 relative">
        <button
          className="md:hidden absolute top-4 left-4"
          onClick={() => setView('chats')}
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-medium">Durum</h1>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg p-4 flex flex-col gap-4">
        <div className="bg-white p-4 flex items-center gap-4 rounded shadow-sm cursor-pointer">
          <div className="relative">
            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl">👤</div>
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-wa-green border-2 border-white rounded-full flex items-center justify-center text-white text-[10px]">+</div>
          </div>
          <div className="flex-1">
            <div className="font-medium">Durumum</div>
            <div className="text-sm text-wa-gray">Durum güncellemesi eklemek için dokunun</div>
          </div>
        </div>

        <div className="text-wa-teal font-medium text-sm mt-2 ml-2">GÜNCELLEMELER</div>

        <div className="bg-white rounded shadow-sm overflow-hidden">
          {[
            { name: 'Annem ❤️', time: 'Bugün 10:45', avatar: '👩' },
            { name: 'Babam', time: 'Bugün 08:20', avatar: '👨' },
            { name: 'Canım Kardeşim', time: 'Dün 23:15', avatar: '👧' },
          ].map((status, i) => (
            <div key={i} className="p-4 flex items-center gap-4 hover:bg-gray-50 cursor-pointer border-b border-wa-border/30 last:border-0">
               <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {status.avatar}
                  </div>
               </div>
               <div className="flex-1">
                  <div className="font-medium">{status.name}</div>
                  <div className="text-sm text-wa-gray">{status.time}</div>
               </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-wa-bg flex justify-center gap-4 shrink-0">
         <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer">
            <Camera size={24} />
         </div>
         <div className="w-12 h-12 bg-wa-teal text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer">
            <CircleDashed size={24} />
         </div>
      </div>
    </div>
  );
}
