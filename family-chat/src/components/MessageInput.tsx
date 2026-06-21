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

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    // Reset input so the same file can be selected again if needed
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="relative flex flex-col z-10 shrink-0">
      {/* Image Preview */}
      {selectedImage && (
        <div className="p-4 bg-wa-bg border-t border-wa-border flex justify-center relative">
          <div className="relative max-w-[200px] max-h-[200px]">
            <img src={selectedImage} alt="Preview" className="rounded-lg shadow-md max-h-[180px] object-contain" />
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg hover:bg-red-600 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 md:gap-4">
        <div className="flex gap-2 md:gap-4 text-wa-gray">
          <button title="Emojis">
            <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          </button>
          <div className="relative">
            <button title="Attach" onClick={() => fileInputRef.current?.click()}>
              <Plus
                size={24}
                className="cursor-pointer hover:text-wa-teal transition-colors"
              />
            </button>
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
          {(message.trim() || selectedImage) ? (
            <button title="Send" onClick={handleSend}>
              <Send
                size={24}
                className="cursor-pointer text-wa-teal hover:text-wa-teal-dark transition-colors"
              />
            </button>
          ) : (
            <button title="Voice Message">
              <Mic size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
