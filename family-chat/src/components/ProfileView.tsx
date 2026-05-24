'use client';

import React from 'react';
import { useChat } from '@/context/ChatContext';
import { Camera, Pencil, ArrowLeft } from 'lucide-react';

export default function ProfileView() {
  const { currentUser, setView } = useChat();

  return (
    <div className="flex flex-col h-full bg-wa-bg">
      <div className="h-[110px] bg-wa-teal-dark flex items-end px-6 pb-4 shrink-0 gap-6">
        <button onClick={() => setView('chats')} className="text-white cursor-pointer mb-0.5">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-white text-xl font-medium">Profil</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center py-8">
          <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-8xl relative group cursor-pointer">
            {currentUser?.avatar || '👤'}
            <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
              <Camera size={32} />
              <span className="text-xs mt-2 uppercase text-center px-4">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        <div className="bg-white px-6 py-4 shadow-sm mb-6">
          <div className="text-wa-teal text-sm mb-4">Adınız</div>
          <div className="flex justify-between items-center">
            <span className="text-lg">{currentUser?.name}</span>
            <Pencil size={20} className="text-wa-gray cursor-pointer" />
          </div>
          <p className="text-sm text-wa-gray mt-6 leading-relaxed">
            Bu, kullanıcı adınız değildir. Bu ad, WhatsApp kişileriniz tarafından görülebilir.
          </p>
        </div>

        <div className="bg-white px-6 py-4 shadow-sm">
          <div className="text-wa-teal text-sm mb-4">Hakkımda</div>
          <div className="flex justify-between items-center">
            <span className="text-lg">Aile her şeydir... ❤️</span>
            <Pencil size={20} className="text-wa-gray cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
