'use client';

import React, { useState } from 'react';
import { Smile, Plus, Mic, Send } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

const COMMON_EMOJIS = ['😀', '😂', '😍', '👍', '🙏', '🔥', '❤️', '🤔', '😎', '😢'];

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const { sendMessage } = useChat();

  const handleSend = () => {
    if (message.trim()) {
      sendMessage(message);
      setMessage('');
      setShowEmojiPicker(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const addEmoji = (emoji: string) => {
    setMessage(prev => prev + emoji);
  };

  return (
    <div className="bg-[#f0f2f5] p-3 flex items-center gap-4 z-20 shrink-0 relative">
      {showEmojiPicker && (
          <div className="absolute bottom-full left-4 mb-2 bg-white shadow-xl rounded-xl p-3 grid grid-cols-5 gap-2 border border-wa-border animate-in slide-in-from-bottom-2 duration-200">
              {COMMON_EMOJIS.map(emoji => (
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

      <div className="flex gap-4 text-wa-gray">
        <Smile
            size={26}
            className={`cursor-pointer transition-colors ${showEmojiPicker ? 'text-wa-teal' : 'hover:text-black'}`}
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        />
        <Plus size={26} className="cursor-pointer hover:text-black transition-colors" />
      </div>
      <div className="flex-1 bg-white rounded-lg px-4 py-2.5 shadow-sm">
        <textarea
          rows={1}
          placeholder="Bir mesaj yazın"
          className="w-full outline-none text-[15px] resize-none max-h-32 flex items-center"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          style={{ height: 'auto' }}
        />
      </div>
      <div className="text-wa-gray flex items-center justify-center w-10">
        {message.trim() ? (
          <Send
            size={26}
            className="cursor-pointer text-wa-teal hover:scale-110 transition-transform"
            onClick={handleSend}
          />
        ) : (
          <Mic size={26} className="cursor-pointer hover:text-black transition-colors" />
        )}
      </div>
    </div>
  );
}
