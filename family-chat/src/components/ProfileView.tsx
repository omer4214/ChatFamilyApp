'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { Camera, Check, Pencil } from 'lucide-react';

export default function ProfileView() {
  const { currentUser, updateProfile } = useChat();
  const [name, setName] = useState(currentUser?.name || '');
  const [isEditingName, setIsEditingName] = useState(false);

  const avatars = ['👤', '👨', '👩', '👧', '👦', '👵', '👴', '🐱', '🐶'];

  const handleUpdateName = () => {
    updateProfile(name, currentUser?.avatar || '👤');
    setIsEditingName(false);
  };

  const handleAvatarChange = (avatar: string) => {
    updateProfile(currentUser?.name || '', avatar);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-wa-bg">
      <div className="h-[110px] bg-wa-teal-dark p-6 flex items-end">
         <h1 className="text-xl font-medium text-white ml-12 mb-2">Profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col items-center py-8">
           <div className="relative group cursor-pointer">
              <div className="w-48 h-48 bg-gray-200 rounded-full flex items-center justify-center text-7xl shadow-md">
                {currentUser?.avatar}
              </div>
              <div className="absolute inset-0 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-white transition-opacity">
                <Camera size={32} />
                <span className="text-[10px] uppercase font-bold mt-1">Profil Fotoğrafını Değiştir</span>
              </div>
           </div>

           <div className="mt-8 flex gap-2 flex-wrap justify-center px-4">
              {avatars.map(a => (
                <button
                  key={a}
                  onClick={() => handleAvatarChange(a)}
                  className={`w-10 h-10 rounded-full text-xl flex items-center justify-center hover:bg-gray-200 ${currentUser?.avatar === a ? 'bg-wa-green/20 border-2 border-wa-green' : 'bg-white'}`}
                >
                  {a}
                </button>
              ))}
           </div>
        </div>

        <div className="bg-white p-6 shadow-sm space-y-8">
           <div>
              <label className="text-sm text-wa-teal font-medium block mb-4 uppercase tracking-wide">Adınız</label>
              <div className="flex items-center justify-between group">
                {isEditingName ? (
                  <div className="flex-1 flex items-center border-b-2 border-wa-green pb-1 mr-4">
                    <input
                      type="text"
                      className="flex-1 outline-none text-lg"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      autoFocus
                    />
                    <Check className="text-wa-green cursor-pointer" onClick={handleUpdateName} />
                  </div>
                ) : (
                  <>
                    <span className="text-lg text-gray-800">{currentUser?.name}</span>
                    <Pencil size={20} className="text-wa-gray cursor-pointer opacity-0 group-hover:opacity-100" onClick={() => setIsEditingName(true)} />
                  </>
                )}
              </div>
              <p className="mt-4 text-sm text-wa-gray leading-relaxed">
                Bu isim telefon rehberinizde kayıtlı olmayan kişilere gösterilir.
              </p>
           </div>

           <div>
              <label className="text-sm text-wa-teal font-medium block mb-4 uppercase tracking-wide">Hakkımda</label>
              <div className="flex items-center justify-between group">
                <span className="text-lg text-gray-800">Müsait</span>
                <Pencil size={20} className="text-wa-gray cursor-pointer opacity-0 group-hover:opacity-100" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
