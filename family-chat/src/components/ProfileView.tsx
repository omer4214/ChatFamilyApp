'use client';

import React from 'react';
import { Camera, Pencil, LogOut } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser, setCurrentUser } = useChat();

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-wa-bg">
      <div className="bg-white flex flex-col items-center py-8 px-6 mb-3">
        <div className="relative group cursor-pointer mb-6">
          <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center text-7xl overflow-hidden">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
            <Camera size={32} />
            <span className="text-xs mt-1 uppercase font-medium">Profil Fotoğrafını Değiştir</span>
          </div>
        </div>

        <div className="w-full space-y-8">
          <div>
            <label className="text-wa-teal text-sm block mb-4 uppercase font-medium">Adınız</label>
            <div className="flex justify-between items-center border-b border-transparent hover:border-wa-border pb-2 transition-colors">
              <span className="text-[17px]">{currentUser?.name}</span>
              <Pencil size={18} className="text-wa-gray cursor-pointer" />
            </div>
            <p className="text-wa-gray text-sm mt-4">
              Bu kullanıcı adı telefon numaranızın yerine geçer ve rehberinizdeki kişiler tarafından görülür.
            </p>
          </div>

          <div>
            <label className="text-wa-teal text-sm block mb-4 uppercase font-medium">Hakkımda</label>
            <div className="flex justify-between items-center border-b border-transparent hover:border-wa-border pb-2 transition-colors">
              <span className="text-[17px]">Müsait</span>
              <Pencil size={18} className="text-wa-gray cursor-pointer" />
            </div>
          </div>
        </div>
      </div>

      <div
        onClick={handleLogout}
        className="bg-white p-4 flex items-center gap-4 text-red-500 cursor-pointer hover:bg-red-50 transition-colors"
      >
        <LogOut size={20} />
        <span className="font-medium">Oturumu Kapat</span>
      </div>
    </div>
  );
}
