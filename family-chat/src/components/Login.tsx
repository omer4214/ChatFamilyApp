'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';

const AVATARS = ['👤', '👨', '👩', '👧', '👦', '👵', '👴', '🧔', '👱‍♀️', '👱‍♂️', '🐱', '🐶', '🦊', '🦁', '🐸', '🐨'];

export default function Login() {
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const { setCurrentUser } = useChat();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const user = {
      id: 'me',
      name: username,
      avatar: avatar,
      online: true,
    };

    localStorage.setItem('family_chat_user', JSON.stringify(user));
    setCurrentUser(user);
  };

  return (
    <div className="min-h-screen bg-wa-bg flex flex-col items-center justify-center p-4">
      <div className="bg-wa-teal-dark w-full h-[220px] absolute top-0 left-0 z-0"></div>

      <div className="z-10 bg-white p-8 rounded shadow-lg w-full max-w-[400px] mt-20">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-wa-green rounded-full flex items-center justify-center">
             <span className="text-white text-2xl">💬</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-700">Aile Sohbeti</h1>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-5xl shadow-inner">
              {avatar}
            </div>
            <div className="grid grid-cols-8 gap-1">
              {AVATARS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setAvatar(emoji)}
                  className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-wa-bg transition-colors ${avatar === emoji ? 'bg-wa-bg ring-2 ring-wa-teal' : ''}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-wa-teal mb-1">İsminiz</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-b-2 border-wa-teal outline-none py-2 text-lg focus:border-wa-green transition-colors"
              placeholder="Adınızı girin..."
              autoFocus
            />
          </div>
          <button
            type="submit"
            className="w-full bg-wa-green text-white py-3 rounded shadow hover:bg-wa-teal transition-colors font-medium"
          >
            SOHBETE BAŞLA
          </button>
        </form>

        <p className="mt-8 text-xs text-wa-gray text-center uppercase tracking-widest">
          Telefon numarası gerekmez
        </p>
      </div>
    </div>
  );
}
