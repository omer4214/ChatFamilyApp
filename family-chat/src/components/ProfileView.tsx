'use client';

import React, { useState } from 'react';
import { ArrowLeft, Edit2, Check } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { setView, currentUser, setCurrentUser } = useChat();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleSaveName = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setIsEditingName(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#f0f2f5]">
      {/* Header */}
      <div className="h-[108px] bg-[#008069] flex items-end p-4 shrink-0">
        <div className="flex items-center gap-6 text-white mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Profil</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {/* Profile Picture */}
        <div className="py-8 flex justify-center">
          <div className="w-[200px] h-[200px] bg-gray-200 rounded-full flex items-center justify-center text-8xl relative group cursor-pointer">
            {currentUser?.avatar || '👤'}
            <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-xs transition-opacity">
              <span className="mb-1 uppercase font-bold">Profil Fotoğrafını</span>
              <span>Değiştir</span>
            </div>
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white px-8 py-4 mb-8 shadow-sm">
          <label className="text-sm text-[#008069] mb-4 block font-medium">Adınız</label>
          <div className="flex items-center justify-between">
            {isEditingName ? (
              <input
                autoFocus
                className="flex-1 border-b-2 border-[#00a884] outline-none pb-1 text-[17px]"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
              />
            ) : (
              <span className="text-[17px]">{currentUser?.name}</span>
            )}
            {isEditingName ? (
              <Check className="text-gray-500 cursor-pointer" size={20} onClick={handleSaveName} />
            ) : (
              <Edit2 className="text-gray-500 cursor-pointer" size={20} onClick={() => setIsEditingName(true)} />
            )}
          </div>
          <p className="mt-6 text-sm text-gray-500">
            Bu isim rehberinizde kayıtlı olmayan WhatsApp kişilerine bu şekilde görünür.
          </p>
        </div>

        {/* About Section */}
        <div className="bg-white px-8 py-4 shadow-sm">
          <label className="text-sm text-[#008069] mb-4 block font-medium">Hakkımda</label>
          <div className="flex items-center justify-between">
            <span className="text-[17px]">{currentUser?.about || 'Müsait'}</span>
            <Edit2 className="text-gray-500 cursor-pointer" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
