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

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-wa-bg p-2 flex flex-col z-10 shrink-0 border-t border-wa-border/30">
      {/* Image Preview */}
      {imagePreview && (
        <div className="p-4 bg-white/50 backdrop-blur-sm border-t border-wa-border flex justify-center relative mb-2 rounded-t-lg">
          <button
            onClick={() => setImagePreview(null)}
            className="absolute top-2 right-2 p-1 bg-gray-500/50 rounded-full text-white hover:bg-gray-700/50 transition-colors"
          >
            <X size={20} />
          </button>
          <img src={imagePreview} alt="Preview" className="max-h-60 rounded shadow-md" />
        </div>
      )}

      <div className="flex items-center gap-2 md:gap-4 px-1 md:px-2">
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
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>
        <div className="flex-1 bg-white rounded-lg px-3 py-2 flex items-center shadow-sm">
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
