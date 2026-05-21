'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Pencil, Check } from 'lucide-react';

export default function ProfileView() {
  const { currentUser, setCurrentUser, setView } = useChat();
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
    <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-wa-bg">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end px-4 pb-4 shrink-0 text-white">
        <div className="flex items-center gap-6">
          <ArrowLeft size={24} className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Profil</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Avatar Section */}
        <div className="flex flex-col items-center py-8">
          <div className="relative group cursor-pointer">
            <div className="w-[200px] h-[200px] bg-gray-300 rounded-full flex items-center justify-center text-[100px] overflow-hidden shadow-md">
              {currentUser?.avatar || '👤'}
            </div>
            <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
              <Camera size={32} />
              <span className="text-xs mt-2 uppercase text-center px-4">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white px-8 py-4 shadow-sm mb-8">
          <label className="text-sm text-wa-teal font-medium mb-4 block">İsminiz</label>
          <div className="flex justify-between items-center group">
            {isEditingName ? (
              <div className="flex-1 flex items-center border-b-2 border-wa-green pb-1">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 outline-none text-lg"
                  autoFocus
                />
                <Check size={20} className="text-wa-gray cursor-pointer hover:text-wa-green" onClick={handleSaveName} />
              </div>
            ) : (
              <>
                <span className="text-lg text-gray-800">{currentUser?.name}</span>
                <Pencil
                  size={20}
                  className="text-wa-gray cursor-pointer opacity-0 group-hover:opacity-100"
                  onClick={() => setIsEditingName(true)}
                />
              </>
            )}
          </div>
          <p className="text-sm text-wa-gray mt-6">
            Bu kullanıcı adınız değildir. Bu isim rehberinde ekli olmayan kişiler tarafından görülebilir.
          </p>
        </div>

        {/* About Section */}
        <div className="bg-white px-8 py-4 shadow-sm">
          <label className="text-sm text-wa-teal font-medium mb-4 block">Hakkımda</label>
          <div className="flex justify-between items-center group">
            <span className="text-lg text-gray-800">Müsait</span>
            <Pencil size={20} className="text-wa-gray cursor-pointer opacity-0 group-hover:opacity-100" />
          </div>
        </div>
      </div>
    </div>
  );
}
