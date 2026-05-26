'use client';

import React from 'react';
import { Camera, Pencil, ArrowLeft } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser, setView } = useChat();

  return (
    <div className="flex-1 flex flex-col bg-wa-bg overflow-hidden">
      <div className="h-[110px] bg-wa-teal text-white flex flex-col justify-end p-6 gap-6 shrink-0 relative">
        <button
          className="md:hidden absolute top-4 left-4"
          onClick={() => setView('chats')}
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-medium">Profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center py-8">
           <div className="relative group cursor-pointer">
              <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center text-8xl overflow-hidden">
                {currentUser?.avatar || '👤'}
              </div>
              <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera size={32} />
                <span className="text-[10px] uppercase mt-1 font-bold">Profil Fotoğrafını Değiştir</span>
              </div>
           </div>
        </div>

        <div className="bg-white px-8 py-4 shadow-sm mb-8">
          <div className="text-sm text-wa-teal mb-4">Adınız</div>
          <div className="flex justify-between items-center">
            <div className="text-lg">{currentUser?.name}</div>
            <Pencil size={20} className="text-wa-gray cursor-pointer" />
          </div>
          <div className="mt-4 text-sm text-wa-gray leading-relaxed">
            Bu kullanıcı adınız değildir. Bu isim WhatsApp kişilerinizde görünecektir.
          </div>
        </div>

        <div className="bg-white px-8 py-4 shadow-sm">
          <div className="text-sm text-wa-teal mb-4">Hakkımda</div>
          <div className="flex justify-between items-center">
            <div className="text-lg">Müsait</div>
            <Pencil size={20} className="text-wa-gray cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
