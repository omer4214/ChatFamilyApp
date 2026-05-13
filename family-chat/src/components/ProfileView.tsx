'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Pencil, Check } from 'lucide-react';

export default function ProfileView({ onClose }: { onClose: () => void }) {
  const { currentUser, setCurrentUser } = useChat();
  const [name, setName] = useState(currentUser?.name || '');
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
      setIsEditing(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg">
      <div className="h-[100px] bg-wa-teal text-white flex items-end p-5">
        <div className="flex items-center gap-6">
          <ArrowLeft className="cursor-pointer" onClick={onClose} />
          <h2 className="text-lg font-medium">Profil</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="py-8 flex flex-col items-center">
          <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-7xl shadow-sm relative group">
            {currentUser?.avatar}
            <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
              <span className="text-white text-[10px] uppercase font-bold text-center px-4">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        <div className="bg-white px-8 py-4 shadow-sm mb-6">
          <div className="text-sm text-wa-teal mb-4">Adınız</div>
          <div className="flex justify-between items-center border-b border-transparent focus-within:border-wa-teal pb-1">
            {isEditing ? (
              <input
                type="text"
                className="w-full outline-none text-lg"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            ) : (
              <div className="text-lg">{currentUser?.name}</div>
            )}

            {isEditing ? (
              <Check className="text-wa-gray cursor-pointer" onClick={handleSave} size={20} />
            ) : (
              <Pencil className="text-wa-gray cursor-pointer" onClick={() => setIsEditing(true)} size={20} />
            )}
          </div>
        </div>

        <div className="px-8 py-4 text-sm text-wa-gray leading-relaxed">
          Bu, kullanıcı adınız değildir. Bu isim, rehberinde numaranız kayıtlı olmayan kişilere ve gruplarda görünecektir.
        </div>

        <div className="bg-white px-8 py-4 shadow-sm mt-4">
          <div className="text-sm text-wa-teal mb-4">Hakkımda</div>
          <div className="flex justify-between items-center">
            <div className="text-lg">Atoms are forever! ⚛️</div>
            <Pencil className="text-wa-gray cursor-pointer" size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}
