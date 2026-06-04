'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Edit2, Check } from 'lucide-react';

export default function ProfileView() {
  const { setView, currentUser, setCurrentUser } = useChat();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleSave = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setIsEditing(false);
  };

  const AVATARS = ['👤', '👨', '👩', '👧', '👦', '👵', '👴', '🦊', '🐱', '🐼', '🐨', '🦁', '🐸', '🚀', '⭐', '🌈'];

  const changeAvatar = (avatar: string) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, avatar };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg/30">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <button onClick={() => setView('chats')} aria-label="Geri">
            <ArrowLeft className="cursor-pointer" />
          </button>
          <h1 className="text-xl font-medium">Profil</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Avatar */}
        <div className="flex flex-col items-center py-8">
          <div className="relative group">
            <div className="w-[160px] h-[160px] bg-gray-200 rounded-full flex items-center justify-center text-7xl shadow-sm">
              {currentUser?.avatar}
            </div>
          </div>

          <div className="mt-6 px-4 w-full">
            <p className="text-wa-teal text-sm mb-3 text-center">Avatar Seçin</p>
            <div className="grid grid-cols-8 gap-2 bg-white p-4 rounded-xl shadow-sm">
              {AVATARS.map(a => (
                <button
                  key={a}
                  onClick={() => changeAvatar(a)}
                  className={`text-2xl hover:scale-125 transition-transform p-1 rounded-lg ${currentUser?.avatar === a ? 'bg-wa-bg' : ''}`}
                >
                  {a}
                </button>
              ))}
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
              <button onClick={handleSave} aria-label="Kaydet">
                <Check className="text-wa-gray cursor-pointer" size={20} />
              </button>
            ) : (
              <button onClick={() => setIsEditing(true)} aria-label="Düzenle">
                <Edit2 className="text-wa-gray cursor-pointer" size={20} />
              </button>
            )}
          </div>
        </div>

        <p className="px-8 text-sm text-wa-gray mb-8">
          Bu isim WhatsApp kişilerinize görünmez. Sadece bu uygulamadaki kullanıcılar görebilir.
        </p>

        {/* Info Section desert */}
        <div className="bg-white px-8 py-4 shadow-sm">
          <label className="text-wa-teal text-sm mb-4 block">Hakkımda</label>
          <div className="flex items-center justify-between">
            <span className="text-[17px]">Müsait</span>
            <button aria-label="Hakkımda düzenle">
              <Edit2 className="text-wa-gray cursor-pointer" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
