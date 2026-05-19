'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';

const AVATARS = ['👤', '👨', '👩', '👧', '👦', '🧔', '👵', '👴', '🤖', '🦊', '🐱', '🐼'];

export default function Login() {
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('👤');
  const { setCurrentUser } = useChat();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const user = {
      id: Date.now().toString(),
      name: username,
      avatar: avatar,
      online: true,
    };

    localStorage.setItem('family_chat_user', JSON.stringify(user));
    setCurrentUser(user);
  };

  return (
    <div className="min-h-screen bg-[#f0f2f5] flex flex-col items-center justify-center p-4">
      <div className="bg-[#00a884] w-full h-[220px] absolute top-0 left-0 z-0 shadow-md"></div>

      <div className="z-10 bg-white p-10 rounded-lg shadow-2xl w-full max-w-[450px] mt-10">
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-[#25d366] rounded-full flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform">
             <span className="text-white text-4xl">🏠</span>
          </div>
          <h1 className="text-3xl font-bold text-[#41525d]">Aile Sohbeti</h1>
          <p className="text-wa-gray text-center text-sm">Ailenizle hemen konuşmaya başlamak için bir isim seçin</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          <div className="flex flex-col items-center gap-4">
              <label className="text-sm font-medium text-wa-teal uppercase tracking-wider">Profil Fotoğrafı Seçin</label>
              <div className="grid grid-cols-6 gap-3">
                  {AVATARS.map(a => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setAvatar(a)}
                        className={`text-2xl w-10 h-10 flex items-center justify-center rounded-full transition-all ${avatar === a ? 'bg-wa-teal scale-125 shadow-md' : 'hover:bg-wa-bg grayscale opacity-60 hover:opacity-100 hover:grayscale-0'}`}
                      >
                          {a}
                      </button>
                  ))}
              </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-wa-teal mb-2 uppercase tracking-widest">Sohbet İsminiz</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-b-2 border-wa-teal outline-none py-3 text-xl focus:border-wa-green transition-all placeholder:text-gray-300"
              placeholder="Adınızı girin..."
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="w-full bg-[#00a884] text-white py-4 rounded-md shadow-lg hover:bg-[#008069] disabled:bg-gray-300 disabled:cursor-not-allowed transition-all font-bold text-lg"
          >
            SOHBETE BAŞLA
          </button>
        </form>

        <div className="mt-10 flex flex-col items-center gap-2">
            <p className="text-[10px] text-wa-gray text-center uppercase tracking-[0.2em] font-bold">
                Telefon numarası gerekmez • %100 Gizli
            </p>
            <div className="flex gap-1 text-wa-gray opacity-30">
                <div className="w-1 h-1 rounded-full bg-current"></div>
                <div className="w-1 h-1 rounded-full bg-current"></div>
                <div className="w-1 h-1 rounded-full bg-current"></div>
            </div>
        </div>
      </div>
    </div>
  );
}
