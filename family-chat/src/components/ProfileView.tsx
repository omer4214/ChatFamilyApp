'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Edit2, Check } from 'lucide-react';

const EMOJIS = ['👤', '👨', '👩', '👧', '👦', '🧔', '👵', '👴', '🤖', '🦊', '🐱', '🐼'];

export default function ProfileView() {
  const { currentUser, setCurrentUser, setView } = useChat();
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(currentUser?.name || '');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleSaveName = () => {
    if (currentUser && tempName.trim()) {
      setCurrentUser({ ...currentUser, name: tempName });
      setIsEditingName(false);
    }
  };

  const handleSelectAvatar = (emoji: string) => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, avatar: emoji });
      setShowEmojiPicker(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-wa-bg border-r border-wa-border animate-in slide-in-from-left duration-300">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-5 shrink-0">
        <div className="flex items-center gap-6 text-white mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Profil</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Avatar Section */}
        <div className="py-8 flex justify-center bg-wa-bg relative group">
          <div
            className="w-48 h-48 bg-white rounded-full flex items-center justify-center text-8xl shadow-sm relative overflow-hidden cursor-pointer"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          >
            {currentUser?.avatar}
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs">
              <Camera size={24} className="mb-1" />
              <span>PROFİL FOTOĞRAFINI<br/>DEĞİŞTİR</span>
            </div>
          </div>
        </div>

        {showEmojiPicker && (
          <div className="bg-white p-4 mx-4 mb-4 rounded-lg shadow-md grid grid-cols-6 gap-4">
            {EMOJIS.map(e => (
              <button
                key={e}
                onClick={() => handleSelectAvatar(e)}
                className="text-3xl hover:bg-wa-bg p-2 rounded transition-colors"
              >
                {e}
              </button>
            ))}
          </div>
        )}

        {/* Name Section */}
        <div className="bg-white px-8 py-4 shadow-sm mb-6">
          <label className="text-sm text-wa-teal block mb-4 font-medium">Adınız</label>
          <div className="flex items-center justify-between">
            {isEditingName ? (
              <div className="flex-1 flex items-center border-b-2 border-wa-teal">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="flex-1 outline-none py-1 text-lg"
                  autoFocus
                />
                <Check className="text-wa-gray cursor-pointer" onClick={handleSaveName} />
              </div>
            ) : (
              <>
                <span className="text-lg">{currentUser?.name}</span>
                <Edit2
                    size={20}
                    className="text-wa-gray cursor-pointer hover:text-wa-teal"
                    onClick={() => setIsEditingName(true)}
                />
              </>
            )}
          </div>
        </div>

        <div className="px-8 text-sm text-wa-gray leading-relaxed">
          Bu isim telefon numaranızın yerine geçecektir. Aile üyeleriniz sizi bu isimle görecektir.
        </div>

        {/* Hakkında Section */}
        <div className="bg-white px-8 py-4 shadow-sm mt-8">
           <label className="text-sm text-wa-teal block mb-4 font-medium">Hakkında</label>
           <div className="flex items-center justify-between">
              <span className="text-lg">Müsait</span>
              <Edit2 size={20} className="text-wa-gray cursor-pointer" />
           </div>
        </div>
      </div>
    </div>
  );
}
