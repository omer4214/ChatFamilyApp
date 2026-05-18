'use client';

import React, { useState } from 'react';
import { Smile, Plus, Mic, Send, Image as ImageIcon, FileText, User, Camera } from 'lucide-react';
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

  const handleSendImage = () => {
    sendMessage('📸 Fotoğraf', 'https://picsum.photos/400/300');
    setShowAttach(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="bg-wa-sidebar-header p-2.5 flex items-center gap-4 z-20 shrink-0 relative">
      <div className="flex gap-4 text-wa-gray">
        <Smile size={24} className="cursor-pointer hover:text-wa-teal transition-colors" />
        <div className="relative">
          <Plus
            size={24}
            className={`cursor-pointer transition-transform ${showAttach ? 'rotate-45 text-wa-teal' : 'hover:text-wa-teal'}`}
            onClick={() => setShowAttach(!showAttach)}
          />
          {showAttach && (
            <div className="absolute bottom-12 left-0 bg-white rounded-xl shadow-xl p-2 flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
               <div
                onClick={handleSendImage}
                className="p-3 hover:bg-wa-bg rounded-full cursor-pointer flex items-center gap-3 text-purple-500"
               >
                 <ImageIcon size={20} />
                 <span className="text-sm text-gray-700 font-medium">Fotoğraflar ve Videolar</span>
               </div>
               <div className="p-3 hover:bg-wa-bg rounded-full cursor-pointer flex items-center gap-3 text-blue-500">
                 <FileText size={20} />
                 <span className="text-sm text-gray-700 font-medium">Belge</span>
               </div>
               <div className="p-3 hover:bg-wa-bg rounded-full cursor-pointer flex items-center gap-3 text-orange-500">
                 <Camera size={20} />
                 <span className="text-sm text-gray-700 font-medium">Kamera</span>
               </div>
               <div className="p-3 hover:bg-wa-bg rounded-full cursor-pointer flex items-center gap-3 text-blue-600">
                 <User size={20} />
                 <span className="text-sm text-gray-700 font-medium">Kişi</span>
               </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 bg-white rounded-lg px-3 py-2 shadow-sm">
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
