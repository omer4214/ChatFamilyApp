'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Edit2, Check, X } from 'lucide-react';

const EMOJI_AVATARS = [
  '👤', '👨', '👩', '👧', '👦', '👵', '👴', '👶',
  '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼',
  '🦁', '🐯', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧',
  '🎨', '🎬', '🎧', '🎮', '🎸', '🎹', '🎷', '🎻',
  '🍕', '🍔', '🍟', '🌭', '🍿', '🍩', '🍪', '🍰',
  '🍎', '🍓', '🍒', '🥑', '🥦', '🥕', '🌽', '🌶️',
  '⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱',
  '🚗', '🚕', '🚓', '🏎️', '🏍️', '🚲', '🚀', '🛸',
];

export default function ProfileView() {
  const { setView, currentUser, setCurrentUser } = useChat();
  const [isEditing, setIsEditing] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');

  const handleSave = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, name };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setIsEditing(false);
  };

  const handleSelectEmoji = (emoji: string) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, avatar: emoji };
      setCurrentUser(updatedUser);
      localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
    }
    setShowEmojiPicker(false);
  };

  return (
    <div className="flex flex-col h-full bg-wa-bg/30">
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
          <div className="relative group cursor-pointer" onClick={() => setShowEmojiPicker(true)}>
            <div className="w-[200px] h-[200px] bg-gray-200 rounded-full flex items-center justify-center text-8xl shadow-sm">
              {currentUser?.avatar}
            </div>
            <div className="absolute inset-0 bg-black/30 rounded-full flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={32} />
              <span className="text-xs mt-2 uppercase text-center px-8">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        {/* Emoji Picker Overlay */}
        {showEmojiPicker && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl w-full max-w-md max-h-[80vh] flex flex-col overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-wa-border flex justify-between items-center bg-wa-teal text-white">
                <h3 className="font-medium">Bir Avatar Seçin</h3>
                <X className="cursor-pointer" onClick={() => setShowEmojiPicker(false)} />
              </div>
              <div className="flex-1 overflow-y-auto p-4 grid grid-cols-4 sm:grid-cols-6 gap-4">
                {EMOJI_AVATARS.map((emoji, index) => (
                  <button
                    key={index}
                    onClick={() => handleSelectEmoji(emoji)}
                    className="text-3xl hover:bg-wa-bg p-2 rounded-xl transition-colors"
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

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
    </div>
  );
}
