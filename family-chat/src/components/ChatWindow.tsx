'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronLeft, Trash2, Smile } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isSameDay, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, setActiveChat, messages, currentUser, isTyping, deleteMessage, addReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredMessage, setHoveredMessage] = useState<string | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  if (!activeChat) {
    return (
      <div className="hidden md:flex flex-1 flex-col items-center justify-center bg-wa-bg border-b-8 border-wa-green">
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

  const chatMessages = messages.filter(
    (m) =>
      activeChat.isGroup
        ? m.receiverId === activeChat.id
        : (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
          (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
  );

  const formatDateHeader = (date: Date) => {
    if (isSameDay(date, new Date())) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  const commonEmojis = ['❤️', '😂', '😮', '😢', '👍', '🙏'];

  return (
    <div className={`flex-1 flex flex-col h-full bg-[#efeae2] relative ${activeChat ? 'flex' : 'hidden md:flex'}`}>
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center">
          <button
            onClick={() => setActiveChat(null)}
            className="md:hidden mr-2 text-wa-gray"
          >
            <ChevronLeft size={24} />
          </button>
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
        <div className="flex gap-4 md:gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="hidden sm:block w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-10 py-4 z-10 space-y-1">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateHeader = index === 0 || !isSameDay(msg.timestamp, chatMessages[index - 1].timestamp);
          const sender = users.find(u => u.id === msg.senderId);

          return (
            <React.Fragment key={msg.id}>
              {showDateHeader && (
                <div className="flex justify-center my-4">
                  <div className="bg-white/80 px-3 py-1.5 rounded-md text-[11px] font-medium text-wa-gray shadow-sm">
                    {formatDateHeader(msg.timestamp)}
                  </div>
                </div>
              )}

              <div
                className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                onMouseEnter={() => setHoveredMessage(msg.id)}
                onMouseLeave={() => setHoveredMessage(null)}
              >
                <div
                  className={`p-1.5 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative mb-1 group ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {!isMe && activeChat.isGroup && (
                    <div className="text-[12px] font-bold text-wa-teal mb-0.5 px-1">
                      {sender?.name}
                    </div>
                  )}

                  <div className="px-1 relative">
                    <p className={`text-[14.5px] ${msg.deleted ? 'italic text-wa-gray/60' : 'text-gray-800'} pr-12 leading-relaxed whitespace-pre-wrap`}>
                      {msg.text}
                    </p>

                    {/* Reactions display */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className="absolute -bottom-4 right-0 flex gap-0.5 bg-white rounded-full px-1.5 py-0.5 shadow-sm border border-gray-100 scale-90 origin-right">
                        {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                          <span key={emoji} title={userIds.length.toString()}>{emoji}</span>
                        ))}
                      </div>
                    )}

                    {/* Message Actions (Desktop hover) */}
                    {hoveredMessage === msg.id && !msg.deleted && (
                      <div className={`absolute top-0 ${isMe ? '-left-12' : '-right-12'} flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity`}>
                         <div className="bg-white rounded-full p-1 shadow-md cursor-pointer text-wa-gray hover:text-wa-teal relative group/emoji">
                            <Smile size={16} />
                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-white rounded-full px-2 py-1 shadow-xl border border-gray-100 hidden group-hover/emoji:flex gap-2">
                               {commonEmojis.map(e => (
                                 <span key={e} onClick={() => addReaction(msg.id, e)} className="hover:scale-125 transition-transform">{e}</span>
                               ))}
                            </div>
                         </div>
                         {isMe && (
                           <div className="bg-white rounded-full p-1 shadow-md cursor-pointer text-wa-gray hover:text-red-500" onClick={() => deleteMessage(msg.id)}>
                             <Trash2 size={16} />
                           </div>
                         )}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-1 px-1">
                     <span className="text-[10px] text-wa-gray leading-none">
                      {format(msg.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                    {isMe && (
                      <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                        {msg.status === 'read' ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </React.Fragment>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm mb-1">
                <div className="flex gap-1 px-1">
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
