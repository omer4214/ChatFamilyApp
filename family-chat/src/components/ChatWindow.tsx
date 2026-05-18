'use client';

import React, { useEffect, useRef } from 'react';
import { MoreVertical, Search, Phone, Video, Smile, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isSameDay, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, addReaction, deleteMessage, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  const chatMessages = messages.filter(
    (m) =>
      activeChat.isGroup
        ? m.receiverId === activeChat.id
        : (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
          (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
  );

  const formatMessageDate = (date: Date) => {
    if (isSameDay(date, new Date())) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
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
        <div className="flex gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 md:py-4 z-10 space-y-1">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateSeparator = index === 0 || !isSameDay(msg.timestamp, chatMessages[index - 1].timestamp);
          const sender = users.find(u => u.id === msg.senderId);

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && (
                <div className="flex justify-center my-4">
                  <div className="bg-white/90 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-500 shadow-sm uppercase tracking-wider">
                    {formatMessageDate(msg.timestamp)}
                  </div>
                </div>
              )}
              <div className={`flex group mb-1 ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`p-1.5 px-2 rounded-lg shadow-sm max-w-[70%] relative ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {/* Actions Menu */}
                  {!msg.deleted && (
                    <div className="absolute right-1 top-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                       <div className="flex bg-white/80 rounded-full shadow-sm">
                          <button
                            onClick={() => addReaction(msg.id, '❤️')}
                            className="p-1 hover:text-red-500 transition-colors"
                          >
                            <Smile size={16} />
                          </button>
                          {isMe && (
                            <button
                              onClick={() => deleteMessage(msg.id)}
                              className="p-1 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          )}
                       </div>
                    </div>
                  )}

                  {!isMe && activeChat.isGroup && (
                    <div className="text-[13px] font-bold text-wa-teal-dark mb-0.5">
                      {sender?.name}
                    </div>
                  )}

                  {msg.image && (
                    <div className="mb-1 rounded overflow-hidden">
                      <img src={msg.image} alt="Sent image" className="max-w-full h-auto" />
                    </div>
                  )}

                  <p className={`text-[14.5px] pr-10 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-gray-500' : ''}`}>
                    {msg.text}
                  </p>

                  <div className="flex items-center justify-end gap-1 mt-0.5">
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
                  {msg.reactions && Object.entries(msg.reactions).length > 0 && (
                    <div className="absolute -bottom-2 -left-1 flex bg-white rounded-full px-1 shadow-sm border border-gray-100 scale-90">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <span key={emoji} title={userIds.length.toString()} className="text-[12px]">
                          {emoji}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </React.Fragment>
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
