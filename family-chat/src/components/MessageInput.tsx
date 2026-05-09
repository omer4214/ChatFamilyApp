'use client';

import React, { useState } from 'react';
import { Smile, Plus, Mic, Send, Image, FileText, User, Camera } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [showAttach, setShowAttach] = useState(false);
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
    <div className="bg-wa-sidebar-header p-2.5 flex items-center gap-4 z-20 shrink-0 relative">
      <div className="flex gap-4 text-wa-gray relative">
        <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
        <div className="relative">
          <Plus
            size={24}
            className={`cursor-pointer hover:text-wa-teal transition-colors ${showAttach ? 'rotate-45 text-wa-teal' : ''}`}
            onClick={() => setShowAttach(!showAttach)}
          />

          {/* Attachment Menu */}
          {showAttach && (
            <div className="absolute bottom-14 left-0 flex flex-col gap-3 animate-in slide-in-from-bottom-4 duration-200">
               <div className="bg-[#bf59cf] p-3 rounded-full text-white cursor-pointer shadow-lg hover:scale-110 transition-transform" title="Belge" role="button" aria-label="Belge">
                  <FileText size={20} />
               </div>
               <div className="bg-[#007bfc] p-3 rounded-full text-white cursor-pointer shadow-lg hover:scale-110 transition-transform" title="Galeri" role="button" aria-label="Galeri">
                  <Image size={20} />
               </div>
               <div className="bg-[#ff2e74] p-3 rounded-full text-white cursor-pointer shadow-lg hover:scale-110 transition-transform" title="Kamera" role="button" aria-label="Kamera">
                  <Camera size={20} />
               </div>
               <div className="bg-[#0eab5b] p-3 rounded-full text-white cursor-pointer shadow-lg hover:scale-110 transition-transform" title="Kişi" role="button" aria-label="Kişi">
                  <User size={20} />
               </div>
            </div>
          )}
        </div>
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
