'use client';

import React, { useState } from 'react';
import { ArrowLeft, Camera, Pencil, Check } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function Settings({ onClose }: { onClose: () => void }) {
  const { currentUser, setCurrentUser } = useChat();
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState(currentUser?.name || '');
  const [isEditingStatus, setIsEditingStatus] = useState(false);
  const [status, setStatus] = useState(currentUser?.status || 'Hey there! I am using Family Chat');

  const handleSaveName = () => {
    if (currentUser) {
        const updated = { ...currentUser, name };
        setCurrentUser(updated);
        localStorage.setItem('family_chat_user', JSON.stringify(updated));
    }
    setIsEditingName(false);
  };

  const handleSaveStatus = () => {
    if (currentUser) {
        const updated = { ...currentUser, status };
        setCurrentUser(updated);
        localStorage.setItem('family_chat_user', JSON.stringify(updated));
    }
    setIsEditingStatus(false);
  };

  return (
    <div className="w-[350px] bg-white flex flex-col h-full border-r border-wa-border animate-in slide-in-from-left duration-300">
      {/* Header */}
      <div className="h-[110px] bg-wa-teal flex items-end px-6 pb-4 shrink-0 text-white gap-6">
        <ArrowLeft className="cursor-pointer mb-1" onClick={onClose} />
        <h1 className="text-xl font-bold">Profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg">
        {/* Avatar Section */}
        <div className="flex flex-col items-center py-8 relative group">
          <div className="w-48 h-48 bg-gray-300 rounded-full flex items-center justify-center text-8xl relative overflow-hidden">
            {currentUser?.avatar || '👤'}
            <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                <Camera className="text-white mb-2" />
                <span className="text-white text-[10px] uppercase font-bold text-center px-4 leading-tight">Profil fotoğrafını değiştir</span>
            </div>
          </div>
        </div>

        {/* Name Section */}
        <div className="bg-white p-6 shadow-sm mb-4">
          <label className="text-wa-teal text-sm mb-4 block">İsminiz</label>
          <div className="flex items-center justify-between gap-4 border-b border-transparent hover:border-gray-200 transition-colors">
            {isEditingName ? (
                <div className="flex-1 flex items-center gap-2">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex-1 outline-none text-lg border-b-2 border-wa-teal"
                        autoFocus
                    />
                    <Check className="text-wa-gray cursor-pointer" size={20} onClick={handleSaveName} />
                </div>
            ) : (
                <>
                    <span className="text-lg text-gray-800">{currentUser?.name}</span>
                    <Pencil className="text-wa-gray cursor-pointer" size={20} onClick={() => setIsEditingName(true)} />
                </>
            )}
          </div>
          <p className="text-wa-gray text-xs mt-6 leading-relaxed">
            Bu sizin kullanıcı adınız veya PIN&apos;iniz değildir. Bu isim Aile Sohbeti kişileriniz tarafından görülebilir.
          </p>
        </div>

        {/* Status Section */}
        <div className="bg-white p-6 shadow-sm">
          <label className="text-wa-teal text-sm mb-4 block">Hakkımda</label>
          <div className="flex items-center justify-between gap-4 border-b border-transparent hover:border-gray-200 transition-colors">
            {isEditingStatus ? (
                 <div className="flex-1 flex items-center gap-2">
                    <input
                        type="text"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="flex-1 outline-none text-lg border-b-2 border-wa-teal"
                        autoFocus
                    />
                    <Check className="text-wa-gray cursor-pointer" size={20} onClick={handleSaveStatus} />
                </div>
            ) : (
                <>
                    <span className="text-lg text-gray-800">{currentUser?.status || 'Hey there! I am using Family Chat'}</span>
                    <Pencil className="text-wa-gray cursor-pointer" size={20} onClick={() => setIsEditingStatus(true)} />
                </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
