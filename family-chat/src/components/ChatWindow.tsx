'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, addReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [inChatSearch, setInChatSearch] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [hoveredMessage, setHoveredMessage] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-wa-bg border-b-8 border-wa-green">
        <div className="text-center">
          <div className="text-5xl mb-4">💬</div>
          <h2 className="text-3xl font-light text-gray-600 mb-2">Web için Aile Sohbeti</h2>
          <p className="text-wa-gray text-sm">
            Mesajlaşmaya başlamak için bir sohbet seçin.
          </p>
        </div>
      </div>
    );
  }

  const chatMessages = messages.filter((m) => {
    if (activeChat.isGroup) {
      return m.receiverId === activeChat.id;
    }
    return (
      (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
      (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
    );
  }).filter(m => m.text.toLowerCase().includes(localSearchQuery.toLowerCase()));

  const getSenderName = (senderId: string) => {
    if (senderId === currentUser?.id) return 'Sen';
    return users.find(u => u.id === senderId)?.name || 'Bilinmeyen';
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50 relative">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30'
              )}
            </div>
          </div>
        </div>

        {inChatSearch ? (
          <div className="absolute inset-0 bg-wa-sidebar-header flex items-center px-4 z-30">
            <div className="flex-1 flex items-center bg-white rounded-lg px-3 py-1 mr-4">
              <Search size={18} className="text-wa-gray mr-3" />
              <input
                type="text"
                placeholder="Mesaj ara"
                autoFocus
                className="w-full outline-none text-sm"
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
              />
            </div>
            <X size={20} className="text-wa-gray cursor-pointer" onClick={() => { setInChatSearch(false); setLocalSearchQuery(''); }} />
          </div>
        ) : (
          <div className="flex gap-6 text-wa-gray">
            <Video size={20} className="cursor-pointer" />
            <Phone size={20} className="cursor-pointer" />
            <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
            <Search size={20} className="cursor-pointer" onClick={() => setInChatSearch(true)} />
            <MoreVertical size={20} className="cursor-pointer" />
          </div>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1">
        {chatMessages.map((msg) => {
          const isMe = msg.senderId === currentUser?.id;
          return (
            <div
              key={msg.id}
              className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-2`}
              onMouseEnter={() => setHoveredMessage(msg.id)}
              onMouseLeave={() => setHoveredMessage(null)}
            >
              <div
                className={`p-2 rounded-lg shadow-sm max-w-[70%] relative ${
                  isMe
                    ? 'bg-wa-outgoing rounded-tr-none'
                    : 'bg-wa-incoming rounded-tl-none'
                } ${msg.deleted ? 'italic text-wa-gray opacity-70' : ''}`}
              >
                {!isMe && activeChat.isGroup && (
                   <div className="text-xs font-bold text-wa-teal mb-1">
                      {getSenderName(msg.senderId)}
                   </div>
                )}

                <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">
                  {msg.text}
                </p>

                <div className="flex items-center justify-end gap-1 mt-1">
                   <span className="text-[10px] text-wa-gray leading-none">
                    {format(msg.timestamp, 'HH:mm', { locale: tr })}
                  </span>
                  {isMe && !msg.deleted && (
                    <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                      {msg.status === 'read' ? '✓✓' : '✓'}
                    </span>
                  )}
                </div>

                {/* Reactions Display */}
                {msg.reactions && msg.reactions.length > 0 && (
                   <div className="absolute -bottom-3 left-2 flex gap-1 bg-white rounded-full px-1.5 py-0.5 shadow-sm border border-gray-100 scale-90 origin-left">
                      {msg.reactions.map((r, i) => (
                        <span key={i} className="text-xs flex items-center gap-0.5">
                          {r.emoji} <span className="text-[10px] text-gray-500">{r.count > 1 ? r.count : ''}</span>
                        </span>
                      ))}
                   </div>
                )}

                {/* Actions Menu */}
                {hoveredMessage === msg.id && !msg.deleted && (
                  <div className={`absolute top-0 ${isMe ? '-left-8' : '-right-8'} flex flex-col gap-1 z-20`}>
                    <div className="bg-white rounded shadow-md border border-gray-100 flex items-center p-1">
                       <button onClick={() => addReaction(msg.id, '❤️')} className="hover:bg-gray-100 p-1 rounded">❤️</button>
                       <button onClick={() => addReaction(msg.id, '👍')} className="hover:bg-gray-100 p-1 rounded">👍</button>
                       <button onClick={() => deleteMessage(msg.id)} className="hover:bg-red-50 p-1 rounded text-red-500">
                          <Trash2 size={14} />
                       </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm mb-1">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}
