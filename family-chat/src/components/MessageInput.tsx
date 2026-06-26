'use client';

import React, { useState, useRef } from 'react';
import { Smile, Plus, Mic, Send, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendMessage } = useChat();

  const handleSend = () => {
    if (message.trim() || image) {
      sendMessage(message, image || undefined);
      setMessage('');
      setImage(null);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-[#f0f2f5] p-2.5 flex flex-col gap-2 z-10 shrink-0">
      {image && (
        <div className="relative w-20 h-20 mb-2 ml-10">
          <img src={image} alt="preview" className="w-full h-full object-cover rounded-lg border-2 border-wa-teal" />
          <button
            onClick={() => setImage(null)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 shadow-md"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex gap-2 md:gap-4 text-wa-gray">
          <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          <div className="relative">
            <Plus
              size={24}
              className="cursor-pointer hover:text-wa-teal transition-colors"
              onClick={() => fileInputRef.current?.click()}
            />
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="image/*"
              onChange={handleImageChange}
            />
          </div>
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
          {(message.trim() || image) ? (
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
    </div>
  );
}
