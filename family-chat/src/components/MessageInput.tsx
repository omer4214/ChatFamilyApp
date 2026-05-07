'use client';

import React, { useState, useEffect } from 'react';
import { Smile, Plus, Mic, Send, Image, FileText, Camera, User, BarChart2, Sticker } from 'lucide-react';
import { useChat } from '@/context/ChatContext';

export default function MessageInput() {
  const [message, setMessage] = useState('');
  const [showPlusMenu, setShowPlusMenu] = useState(false);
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

  useEffect(() => {
    const handleClickOutside = () => setShowPlusMenu(false);
    if (showPlusMenu) {
        window.addEventListener('click', handleClickOutside);
    }
    return () => window.removeEventListener('click', handleClickOutside);
  }, [showPlusMenu]);

  const attachments = [
    { icon: <Image size={20} className="text-blue-500" />, label: 'Belgeler', color: 'bg-blue-100' },
    { icon: <Camera size={20} className="text-red-500" />, label: 'Kamera', color: 'bg-red-100' },
    { icon: <FileText size={20} className="text-purple-500" />, label: 'Fotoğraf ve Video', color: 'bg-purple-100' },
    { icon: <User size={20} className="text-blue-400" />, label: 'Kişi', color: 'bg-blue-50' },
    { icon: <BarChart2 size={20} className="text-orange-500" />, label: 'Anket', color: 'bg-orange-100' },
    { icon: <Sticker size={20} className="text-teal-500" />, label: 'Yeni Çıkartma', color: 'bg-teal-100' },
  ];

  return (
    <div className="bg-wa-sidebar-header p-2.5 flex items-center gap-4 z-30 shrink-0 relative">
      {/* Plus Menu */}
      {showPlusMenu && (
          <div
            className="absolute bottom-16 left-12 bg-white rounded-xl shadow-xl p-2 w-52 border border-wa-border flex flex-col gap-1 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
              {attachments.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 hover:bg-wa-bg cursor-pointer rounded-lg transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.color}`}>
                          {item.icon}
                      </div>
                      <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
              ))}
          </div>
      )}

      <div className="flex gap-4 text-wa-gray items-center">
        <Smile size={24} className="cursor-pointer" />
        <div className={`transition-transform duration-200 ${showPlusMenu ? 'rotate-45' : ''}`}>
            <Plus
                size={24}
                className="cursor-pointer"
                onClick={(e) => { e.stopPropagation(); setShowPlusMenu(!showPlusMenu); }}
            />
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
