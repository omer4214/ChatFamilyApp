'use client';

import React, { useState } from 'react';
import { Camera, Check, Pencil } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function ProfileView() {
  const { currentUser, updateProfile } = useChat();
  const [name, setName] = useState(currentUser?.name || '');
  const [isEditing, setIsEditing] = useState(false);

  const avatars = ['👤', '👨', '👩', '👧', '👦', '👵', '👴', '🧔', '👱‍♀️', '🐱', '🐶', '🦄'];

  const handleSave = () => {
    updateProfile(name, currentUser?.avatar || '👤');
    setIsEditing(false);
  };

  const handleAvatarSelect = (avatar: string) => {
    updateProfile(currentUser?.name || '', avatar);
  };

  return (
    <div className="flex-1 bg-wa-bg flex flex-col h-full overflow-hidden">
      <div className="h-[110px] bg-wa-teal-dark flex items-end px-6 pb-4 shrink-0">
        <h2 className="text-white text-xl font-medium">Profil</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Avatar Section */}
        <div className="flex flex-col items-center py-8 bg-white mb-6">
          <div className="relative group cursor-pointer mb-6">
            <div className="w-40 h-40 bg-gray-100 rounded-full flex items-center justify-center text-7xl shadow-sm">
              {currentUser?.avatar}
            </div>
            <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={24} />
              <span className="text-[10px] uppercase mt-1 font-bold">Profil Fotoğrafını Değiştir</span>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap justify-center px-8">
            {avatars.map((a) => (
              <button
                key={a}
                onClick={() => handleAvatarSelect(a)}
                className={`text-2xl p-2 rounded-full hover:bg-wa-bg transition-colors ${currentUser?.avatar === a ? 'bg-wa-bg border-2 border-wa-green' : ''}`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white px-8 py-4 mb-6 shadow-sm">
          <label className="text-wa-teal text-sm mb-4 block">Adınız</label>
          <div className="flex items-center justify-between">
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 border-b-2 border-wa-green outline-none py-1 text-lg"
                autoFocus
              />
            ) : (
              <span className="text-lg">{currentUser?.name}</span>
            )}

            <button
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="text-wa-gray hover:text-wa-teal transition-colors"
            >
              {isEditing ? <Check size={20} className="text-wa-green" /> : <Pencil size={20} />}
            </button>
          </div>
          <p className="mt-6 text-sm text-wa-gray">
            Bu isim rehberinizde kayıtlı olmayan kişilere görünebilir.
          </p>
        </div>

        {/* About Section */}
        <div className="bg-white px-8 py-4 shadow-sm">
          <label className="text-wa-teal text-sm mb-4 block">Hakkımda</label>
          <div className="flex items-center justify-between">
            <span className="text-lg">Müsait</span>
            <Pencil size={20} className="text-wa-gray" />
          </div>
        </div>
      </div>
    </div>
  );
}
