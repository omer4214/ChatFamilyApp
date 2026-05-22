'use client';

import React, { useState } from 'react';
import { Camera, Pencil } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser, setCurrentUser } = useChat();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleSave = () => {
    if (currentUser && name.trim()) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
      setIsEditing(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg">
      <div className="p-4 bg-wa-sidebar-header border-b border-wa-border">
        <h1 className="text-xl font-bold">Profil</h1>
      </div>

      <div className="flex flex-col items-center py-8">
        <div className="relative group cursor-pointer">
          <div className="w-40 h-40 bg-gray-200 rounded-full flex items-center justify-center text-7xl shadow-md">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera size={32} />
            <span className="text-[10px] mt-1 text-center px-4 uppercase font-bold leading-tight">
              Profil fotoğrafını değiştir
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 shadow-sm mb-6">
        <label className="text-wa-teal text-sm mb-4 block">Adınız</label>
        <div className="flex items-center justify-between">
          {isEditing ? (
            <div className="flex-1 flex items-center gap-2 border-b-2 border-wa-teal">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 outline-none py-1 text-lg"
                autoFocus
              />
              <button onClick={handleSave} className="text-wa-teal font-bold text-sm">BİTTİ</button>
            </div>
          ) : (
            <>
              <span className="text-lg">{currentUser?.name}</span>
              <Pencil
                size={20}
                className="text-wa-gray cursor-pointer"
                onClick={() => setIsEditing(true)}
              />
            </>
          )}
        </div>
        <p className="mt-4 text-sm text-wa-gray leading-tight">
          Bu, telefon numaranız değildir. Bu isim, Aile Sohbeti kişileriniz tarafından görülebilir.
        </p>
      </div>

      <div className="bg-white p-6 shadow-sm">
        <label className="text-wa-teal text-sm mb-2 block">Hakkımda</label>
        <div className="flex items-center justify-between">
          <span className="text-lg">Müsait</span>
          <Pencil size={20} className="text-wa-gray cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
