'use client';

import React, { useState, useRef } from 'react';
import { Smile, Plus, Mic, Send, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendMessage } = useChat();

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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    <div className="flex flex-col z-10 shrink-0">
      {selectedImage && (
        <div className="bg-[#f0f2f5] p-4 flex justify-center relative border-b border-gray-200">
          <img src={selectedImage} alt="Preview" className="max-h-40 rounded shadow-sm" />
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-2 right-2 bg-gray-500 text-white rounded-full p-1 hover:bg-gray-600 transition-colors"
            aria-label="Resmi Kaldır"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="bg-[#f0f2f5] p-2.5 flex items-center gap-2 md:gap-4">
        <div className="flex gap-2 md:gap-4 text-wa-gray">
          <button aria-label="Emoji">
            <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          </button>
          <button aria-label="Ekle" onClick={() => fileInputRef.current?.click()}>
            <Plus size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleFileChange}
          />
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
          {message.trim() || selectedImage ? (
            <button onClick={handleSend} aria-label="Gönder">
              <Send
                size={24}
                className="cursor-pointer text-wa-teal hover:text-wa-teal-dark transition-colors"
              />
            </button>
          ) : (
            <button aria-label="Sesli Mesaj">
              <Mic size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
