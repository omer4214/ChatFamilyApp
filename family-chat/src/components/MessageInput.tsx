'use client';

import React, { useState, useRef } from 'react';
import { Smile, Plus, Mic, Send, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

const EMOJIS = ['😀', '😂', '🥰', '😍', '😊', '🤔', '😎', '😭', '😡', '👍', '🙏', '❤️', '🔥', '✨', '🎉', '🏠'];

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { sendMessage } = useChat();

  const handleSend = () => {
    if (message.trim() || image) {
      sendMessage(message, image || undefined);
      setMessage('');
      setImage(null);
      setShowEmojiPicker(false);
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
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const addEmoji = (emoji: string) => {
    setMessage(prev => prev + emoji);
  };

  return (
    <div className="bg-[#f0f2f5] p-2.5 flex flex-col gap-2 z-20 shrink-0 relative">
      {/* Image Preview */}
      {image && (
        <div className="bg-white p-2 rounded-lg mb-2 relative inline-block w-fit self-center shadow-md border border-wa-border">
          <img src={image} alt="Preview" className="max-h-32 rounded" />
          <button
            onClick={() => setImage(null)}
            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 shadow-lg"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* Emoji Picker */}
      {showEmojiPicker && (
        <div className="absolute bottom-full left-0 mb-2 bg-white shadow-xl rounded-lg p-3 grid grid-cols-8 gap-2 border border-wa-border z-30">
          {EMOJIS.map(emoji => (
            <button
              key={emoji}
              onClick={() => addEmoji(emoji)}
              className="text-2xl hover:bg-wa-bg p-1 rounded transition-colors"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex gap-2 md:gap-4 text-wa-gray">
          <button onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
            <Smile size={24} className={`cursor-pointer hover:text-wa-teal transition-colors ${showEmojiPicker ? 'text-wa-teal' : ''}`} />
          </button>
          <button onClick={() => fileInputRef.current?.click()}>
            <Plus size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/*"
            className="hidden"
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
          {message.trim() || image ? (
            <button onClick={handleSend}>
              <Send
                size={24}
                className="cursor-pointer text-wa-teal hover:text-wa-teal-dark transition-colors"
              />
            </button>
          ) : (
            <Mic size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
          )}
        </div>
      </div>
    </div>
  );
}
