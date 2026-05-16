'use client';

import React, { useState } from 'react';
import { Smile, Paperclip, Mic, Send } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [text, setText] = useState('');
  const { sendMessage } = useChat();

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    sendMessage(text);
    setText('');
  };

  return (
    <div className="bg-wa-sidebar-header px-4 py-2 flex items-center gap-4 shrink-0 z-10">
      <div className="flex gap-4 text-wa-gray">
        <Smile size={24} className="cursor-pointer hover:text-gray-600" />
        <Paperclip size={24} className="cursor-pointer hover:text-gray-600 -rotate-45" />
      </div>

      <form onSubmit={handleSend} className="flex-1">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Bir mesaj yazın"
          className="w-full bg-white rounded-lg px-4 py-2.5 outline-none text-sm"
        />
      </form>

      <div className="text-wa-gray">
        {text.trim() ? (
          <Send
            size={24}
            className="cursor-pointer text-wa-teal hover:text-wa-teal-dark"
            onClick={handleSend}
          />
        ) : (
          <Mic size={24} className="cursor-pointer hover:text-gray-600" />
        )}
      </div>
    </div>
  );
}
