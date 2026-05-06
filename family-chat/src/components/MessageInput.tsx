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
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="bg-wa-sidebar-header p-2.5 flex items-center gap-4 z-10 shrink-0">
      <div className="flex gap-4 text-wa-gray">
        <Smile size={24} className="cursor-pointer" />
        <Plus size={24} className="cursor-pointer" />
      </div>
      <div className="flex-1 bg-white rounded-lg px-3 py-2">
        <input
          type="text"
          placeholder="Bir mesaj yazın"
          className="w-full outline-none text-[15px]"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />
      </div>
      <div className="text-wa-gray">
        {message.trim() ? (
          <Send
            size={24}
            className="cursor-pointer text-wa-teal"
            onClick={handleSend}
          />
        ) : (
          <Mic size={24} className="cursor-pointer" />
        )}
      </div>
    </div>
  );
}
