'use client';

import React, { useState, useRef } from 'react';
import { Smile, Plus, Mic, Send, X, Image as ImageIcon } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendMessage } = useChat();

  const handleSend = () => {
    if (message.trim() || imagePreview) {
      sendMessage(message, imagePreview || undefined);
      setMessage('');
      setImagePreview(null);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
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
    <div className="flex flex-col z-10 shrink-0">
      {/* Image Preview */}
      {imagePreview && (
        <div className="bg-[#f0f2f5] p-4 pb-0 flex justify-center relative">
          <div className="relative group bg-white p-2 rounded-lg shadow-md max-w-xs">
            <img src={imagePreview} alt="Preview" className="max-h-48 rounded-md" />
            <button
              onClick={() => setImagePreview(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 md:gap-4">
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
              onChange={handleImageSelect}
              accept="image/*"
              className="hidden"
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
          {(message.trim() || imagePreview) ? (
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
