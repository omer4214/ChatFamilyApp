'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ArrowLeft, Smile, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, setActiveChat, messages, currentUser, isTyping, deleteMessage, addReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showOptions, setShowOptions] = useState<string | null>(null);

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

  const chatMessages = messages.filter((m) => {
    if (activeChat.isGroup) {
      return m.receiverId === activeChat.id;
    }
    return (
      (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
      (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
    );
  });

  const formatDateLabel = (date: Date) => {
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  return (
    <div className={`flex-1 flex flex-col h-full bg-[#efeae2] relative z-20 ${!activeChat ? 'hidden md:flex' : 'flex'}`}>
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center overflow-hidden">
          <ArrowLeft
            className="md:hidden mr-2 cursor-pointer text-wa-gray"
            onClick={() => setActiveChat(null)}
          />
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl shrink-0">
            {activeChat.avatar}
          </div>
          <div className="ml-3 overflow-hidden">
            <div className="font-medium truncate">{activeChat.name}</div>
            <div className="text-xs text-wa-gray truncate">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.isGroup
                  ? users.filter(u => !u.isGroup).map(u => u.name.split(' ')[0]).join(', ')
                  : activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30'
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 text-wa-gray shrink-0">
          <Video size={20} className="cursor-pointer hidden sm:block" />
          <Phone size={20} className="cursor-pointer hidden sm:block" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto hidden sm:block"></div>
          <Search size={20} className="cursor-pointer" />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-10 py-4 z-10">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDate = index === 0 || formatDateLabel(msg.timestamp) !== formatDateLabel(chatMessages[index-1].timestamp);
          const sender = users.find(u => u.id === msg.senderId);

          return (
            <React.Fragment key={msg.id}>
              {showDate && (
                <div className="flex justify-center my-4">
                  <div className="bg-white/80 px-3 py-1.5 rounded-lg text-[12.5px] text-gray-500 shadow-sm uppercase">
                    {formatDateLabel(msg.timestamp)}
                  </div>
                </div>
              )}
              <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-1 group`}>
                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                  onMouseEnter={() => setShowOptions(msg.id)}
                  onMouseLeave={() => setShowOptions(null)}
                >
                  {activeChat.isGroup && !isMe && (
                     <div className="text-[13px] font-medium text-wa-teal-dark mb-0.5">
                        {sender?.name}
                     </div>
                  )}
                  <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-gray-500' : ''}`}>
                    {msg.text}
                  </p>

                  {/* Reactions Display */}
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 -mb-1 bg-white/50 rounded-full px-1.5 py-0.5 border border-gray-100 w-fit">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <span
                          key={emoji}
                          className="text-[12px] cursor-pointer hover:scale-110 transition-transform"
                          onClick={() => addReaction(msg.id, emoji)}
                          title={userIds.length > 1 ? `${userIds.length} kişi` : ''}
                        >
                          {emoji}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px] text-wa-gray leading-none uppercase">
                      {format(msg.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                    {isMe && (
                      <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                        {msg.status === 'read' ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>

                  {/* Context Actions */}
                  {showOptions === msg.id && !msg.deleted && (
                    <div className="absolute top-1 right-1 flex gap-1 bg-inherit px-1 rounded-bl-lg shadow-sm">
                      <Smile
                        size={16}
                        className="text-wa-gray hover:text-wa-teal cursor-pointer"
                        onClick={() => addReaction(msg.id, '❤️')}
                      />
                      {isMe && (
                        <Trash2
                          size={16}
                          className="text-wa-gray hover:text-red-500 cursor-pointer"
                          onClick={() => deleteMessage(msg.id)}
                        />
                      )}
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
