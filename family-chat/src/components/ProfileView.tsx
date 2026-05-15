'use client';

import React, { useState } from 'react';
import { Camera, Pencil, Check } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser, setCurrentUser } = useChat();
  const [name, setName] = useState(currentUser?.name || '');
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdateName = () => {
    if (currentUser && name.trim()) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
      setIsEditing(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg">
      <div className="h-[110px] bg-wa-teal-dark flex items-end p-6 shrink-0">
        <h1 className="text-white text-xl font-medium">Profil</h1>
      </div>

      <div className="flex flex-col items-center py-8 bg-white">
        <div className="relative group cursor-pointer">
          <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-7xl overflow-hidden">
            {currentUser?.avatar || '👤'}
          </div>
          <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs uppercase font-medium">
            <Camera size={24} className="mb-1" />
            Profil fotoğrafını <br /> değiştir
          </div>
        </div>
      </div>

      <div className="mt-4 bg-white p-6 space-y-6">
        <div>
          <label className="block text-sm text-wa-teal mb-4">Adınız</label>
          <div className="flex items-center justify-between border-b border-transparent hover:border-gray-200 focus-within:border-wa-teal transition-colors py-1">
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
                className="flex-1 outline-none text-[17px]"
                onKeyDown={(e) => e.key === 'Enter' && handleUpdateName()}
              />
            ) : (
              <span className="text-[17px]">{currentUser?.name}</span>
            )}

            <button onClick={() => isEditing ? handleUpdateName() : setIsEditing(true)} className="text-wa-gray">
              {isEditing ? <Check size={20} className="text-wa-teal" /> : <Pencil size={20} />}
            </button>
          </div>
        </div>

        <p className="text-sm text-wa-gray leading-relaxed">
          Bu isim rehberinizde kayıtlı olmayan kişilere gösterilir.
        </p>

        <div>
          <label className="block text-sm text-wa-teal mb-4">Hakkımda</label>
          <div className="flex items-center justify-between py-1">
            <span className="text-[17px]">Müsait</span>
            <button className="text-wa-gray">
              <Pencil size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
