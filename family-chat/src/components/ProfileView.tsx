'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Edit2, Check, X } from 'lucide-react';

const AVATARS = [
  '👤', '👨', '👩', '👧', '👦', '👵', '👴', '👶',
  '👨‍🦱', '👩‍🦱', '👨‍🦳', '👩‍🦳', '🧔', '👩‍🦰', '👨‍🎨', '👩‍🔬',
  '🐱', '🐶', '🦊', '🦁', '🐼', '🐨', '🐯', '🐸'
];

export default function ProfileView() {
  const { setView, currentUser, setCurrentUser } = useChat();
  const [isEditing, setIsEditing] = useState(false);
  const [isChoosingAvatar, setIsChoosingAvatar] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleSave = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setIsEditing(false);
  };

  const handleAvatarSelect = (avatar: string) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, avatar };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setIsChoosingAvatar(false);
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg/30 relative">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Profil</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Avatar */}
        <div className="flex flex-col items-center py-8">
          <div className="relative group cursor-pointer" onClick={() => setIsChoosingAvatar(true)}>
            <div className="w-[200px] h-[200px] bg-gray-200 rounded-full flex items-center justify-center text-8xl shadow-sm">
              {currentUser?.avatar}
            </div>
            <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={32} />
              <span className="text-xs mt-2 uppercase text-center px-8">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white px-8 py-4 shadow-sm mb-6">
          <label className="text-wa-teal text-sm mb-4 block">Adınız</label>
          <div className="flex items-center justify-between border-b border-transparent focus-within:border-wa-teal transition-colors pb-1">
            {isEditing ? (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 outline-none text-[17px]"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              />
            ) : (
              <span className="text-[17px]">{currentUser?.name}</span>
            )}
            {isEditing ? (
              <Check className="text-wa-gray cursor-pointer" size={20} onClick={handleSave} />
            ) : (
              <Edit2 className="text-wa-gray cursor-pointer" size={20} onClick={() => setIsEditing(true)} />
            )}
          </div>
        </div>

        <p className="px-8 text-sm text-wa-gray mb-8">
          Bu isim WhatsApp kişilerinize görünmez. Sadece bu uygulamadaki kullanıcılar görebilir.
        </p>

        {/* Info Section */}
        <div className="bg-white px-8 py-4 shadow-sm">
          <label className="text-wa-teal text-sm mb-4 block">Hakkımda</label>
          <div className="flex items-center justify-between">
            <span className="text-[17px]">Müsait</span>
            <Edit2 className="text-wa-gray cursor-pointer" size={20} />
          </div>
        </div>
      </div>

      {/* Avatar Picker Overlay */}
      {isChoosingAvatar && (
        <div className="absolute inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Bir Avatar Seçin</h2>
              <button onClick={() => setIsChoosingAvatar(false)} className="p-2 hover:bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 max-h-[400px] overflow-y-auto p-2">
              {AVATARS.map((avatar, index) => (
                <button
                  key={index}
                  onClick={() => handleAvatarSelect(avatar)}
                  className={`text-4xl p-4 rounded-2xl hover:bg-wa-bg transition-colors ${currentUser?.avatar === avatar ? 'bg-wa-bg border-2 border-wa-teal' : ''}`}
                >
                  {avatar}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
