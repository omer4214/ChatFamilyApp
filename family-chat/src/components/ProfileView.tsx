'use client';

import React from 'react';
import { Camera, Pencil } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser } = useChat();

  return (
    <div className="flex-1 overflow-y-auto bg-wa-bg">
      <div className="flex flex-col items-center py-8 bg-white mb-4">
        <div className="relative group cursor-pointer">
          <div className="w-[200px] h-[200px] bg-gray-100 rounded-full flex items-center justify-center text-8xl overflow-hidden border">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera size={32} />
            <span className="text-xs mt-1 font-medium uppercase text-center px-4">Profil fotoğrafını değiştir</span>
          </div>
        </div>
      </div>

      <div className="bg-white px-8 py-4 mb-4 shadow-sm">
        <label className="text-sm text-wa-teal mb-4 block font-medium">Adınız</label>
        <div className="flex justify-between items-center border-b border-transparent hover:border-wa-border pb-2">
           <span className="text-lg">{currentUser?.name}</span>
           <Pencil size={18} className="text-wa-gray cursor-pointer" />
        </div>
        <p className="text-xs text-wa-gray mt-4 leading-relaxed">
          Bu isim telefon numaranızla giriş yapmadığınız için sadece bu tarayıcıda görünecektir.
        </p>
      </div>

      <div className="bg-white px-8 py-4 shadow-sm">
        <label className="text-sm text-wa-teal mb-4 block font-medium">Hakkımda</label>
        <div className="flex justify-between items-center border-b border-transparent hover:border-wa-border pb-2">
           <span className="text-lg">Müsait</span>
           <Pencil size={18} className="text-wa-gray cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
