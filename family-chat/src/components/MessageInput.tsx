'use client';

import React, { useState } from 'react';
import { Smile, Plus, Mic, Send } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const { sendMessage } = useChat();

  const handleSend = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 md:gap-4 z-10 shrink-0">
      <div className="flex gap-2 md:gap-4 text-wa-gray">
        <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
        <Plus size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
      </div>
      <div className="flex-1 bg-white rounded-lg px-3 py-2 flex items-center">
        <input
          type="text"
          placeholder="Bir mesaj yazın"
          className="w-full outline-none text-[15px] bg-transparent"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />
      </div>
      <div className="text-wa-gray w-8 flex justify-center">
        {message.trim() ? (
          <Send
            size={24}
            className="cursor-pointer text-wa-teal hover:text-wa-teal-dark transition-colors"
            onClick={handleSend}
          />
        ) : (
          <Mic size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
        )}
      </div>
    </div>
  );
}
