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
    <div className="bg-wa-sidebar-header p-2.5 flex items-center gap-4 z-20 shrink-0 border-t border-wa-border/30">
      <div className="flex gap-4 text-wa-gray ml-2">
        <Smile size={24} className="cursor-pointer hover:text-gray-600 transition-colors" />
        <Plus size={24} className="cursor-pointer hover:text-gray-600 transition-colors" />
      </div>
      <div className="flex-1 bg-white rounded-lg px-4 py-2.5 shadow-sm">
        <input
          type="text"
          placeholder="Bir mesaj yazın"
          className="w-full outline-none text-[15px]"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
        />
      </div>
      <div className="text-wa-gray mr-2">
        {message.trim() ? (
          <div
            className="w-10 h-10 bg-wa-teal rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal-dark transition-colors"
            onClick={handleSend}
          >
            <Send size={20} />
          </div>
        ) : (
          <div className="w-10 h-10 flex items-center justify-center cursor-pointer hover:bg-wa-border/30 rounded-full transition-colors">
            <Mic size={24} />
          </div>
        )}
      </div>
    </div>
  );
}
