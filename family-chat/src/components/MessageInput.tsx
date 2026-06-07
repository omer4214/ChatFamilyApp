'use client';

import React, { useState, useRef } from 'react';
import { Smile, Plus, Mic, Send, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { sendMessage } = useChat();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = () => {
    if (message.trim() || selectedImage) {
      sendMessage(message, selectedImage || undefined);
      setMessage('');
      setSelectedImage(null);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="relative">
      {/* Image Preview Overlay */}
      {selectedImage && (
        <div className="absolute bottom-full left-0 right-0 p-4 bg-wa-bg border-t border-wa-border flex flex-col gap-2 z-20">
          <div className="flex justify-between items-center px-2">
            <span className="text-sm font-medium text-wa-teal">Fotoğraf Önizleme</span>
            <button
              onClick={() => setSelectedImage(null)}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            >
              <X size={20} className="text-wa-gray" />
            </button>
          </div>
          <div className="max-h-[300px] overflow-hidden rounded-lg border border-wa-border bg-black flex justify-center">
            <img src={selectedImage} alt="Preview" className="max-h-[300px] object-contain" />
          </div>
        </div>
      )}

      <div className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 md:gap-4 z-10 shrink-0">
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
              onChange={handleImageChange}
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
          {(message.trim() || selectedImage) ? (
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
