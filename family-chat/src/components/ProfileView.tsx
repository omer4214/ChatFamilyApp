'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { Pencil, Check } from 'lucide-react';

export default function ProfileView() {
  const { currentUser, setCurrentUser } = useChat();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleUpdateName = () => {
    if (currentUser && name.trim()) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
      setIsEditingName(false);
    }
  };

  return (
    <div className="flex-1 bg-wa-bg overflow-y-auto">
      <div className="flex flex-col items-center py-8 bg-white mb-4">
        <div className="w-40 h-40 bg-gray-100 rounded-full flex items-center justify-center text-7xl relative group cursor-pointer border border-wa-border">
          {currentUser?.avatar || '👤'}
          <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white text-xs font-bold transition-opacity">
            <Pencil size={24} className="mb-1" />
            PROFİL FOTOĞRAFINI<br/>DEĞİŞTİR
          </div>
        </div>
      </div>

      <div className="bg-white px-8 py-4 mb-4">
        <label className="text-sm text-wa-teal font-medium block mb-4 uppercase">Adınız</label>
        <div className="flex items-center justify-between">
          {isEditingName ? (
            <div className="flex-1 flex items-center border-b-2 border-wa-teal py-1">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-800"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleUpdateName()}
              />
              <Check
                size={20}
                className="text-wa-gray cursor-pointer hover:text-wa-teal"
                onClick={handleUpdateName}
              />
            </div>
          ) : (
            <>
              <span className="text-gray-800 text-lg">{currentUser?.name}</span>
              <Pencil
                size={20}
                className="text-wa-gray cursor-pointer hover:text-wa-teal"
                onClick={() => setIsEditingName(true)}
              />
            </>
          )}
        </div>
        <p className="text-sm text-wa-gray mt-6">
          Bu isim telefon numaranızın kayıtlı olmadığı kişilere gösterilir.
        </p>
      </div>

      <div className="bg-white px-8 py-4 mb-4">
        <label className="text-sm text-wa-teal font-medium block mb-4 uppercase">Hakkımda</label>
        <div className="flex items-center justify-between">
          <span className="text-gray-800 text-lg">Müsait</span>
          <Pencil size={20} className="text-wa-gray cursor-pointer hover:text-wa-teal" />
        </div>
      </div>
    </div>
  );
}
