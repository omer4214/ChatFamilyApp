'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, toggleReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [inChatSearch, setInChatSearch] = useState(false);
  const [inChatSearchQuery, setInChatSearchQuery] = useState('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, activeChat]);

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
  });

  const filteredChatMessages = inChatSearchQuery
    ? chatMessages.filter(m => m.text.toLowerCase().includes(inChatSearchQuery.toLowerCase()))
    : chatMessages;

  const renderDateSeparator = (msg: Message, prevMsg: Message | null) => {
    if (!prevMsg || !isSameDay(msg.timestamp, prevMsg.timestamp)) {
      let label = format(msg.timestamp, 'd MMMM yyyy', { locale: tr });
      const today = new Date();
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      if (isSameDay(msg.timestamp, today)) label = 'Bugün';
      else if (isSameDay(msg.timestamp, yesterday)) label = 'Dün';

      return (
        <div className="flex justify-center my-4">
          <div className="bg-white/80 px-3 py-1.5 rounded-lg text-xs font-medium text-wa-gray uppercase shadow-sm">
            {label}
          </div>
        </div>
      );
    }
    return null;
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
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl overflow-hidden">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.isGroup
                    ? users.filter(u => activeChat.participants?.includes(u.id)).map(u => u.name).join(', ')
                    : (activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" onClick={() => setInChatSearch(true)} />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* In-Chat Search Bar */}
      {inChatSearch && (
        <div className="absolute top-[60px] left-0 right-0 h-[60px] bg-wa-sidebar-header z-20 flex items-center px-4 gap-4 border-b border-wa-border shadow-md">
            <X size={24} className="cursor-pointer text-wa-gray" onClick={() => {setInChatSearch(false); setInChatSearchQuery('');}} />
            <div className="flex-1 bg-white rounded-lg flex items-center px-3 py-1.5">
                <input
                    type="text"
                    placeholder="Mesajlarda ara"
                    className="w-full outline-none text-sm"
                    value={inChatSearchQuery}
                    onChange={(e) => setInChatSearchQuery(e.target.value)}
                    autoFocus
                />
            </div>
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1">
        {filteredChatMessages.map((msg, idx) => {
          const isMe = msg.senderId === currentUser?.id;
          const prevMsg = idx > 0 ? filteredChatMessages[idx - 1] : null;
          const sender = users.find(u => u.id === msg.senderId);

          return (
            <React.Fragment key={msg.id}>
              {renderDateSeparator(msg, prevMsg)}
              <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[70%] relative mb-1 group ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {/* Sender Name in Group */}
                  {activeChat.isGroup && !isMe && (!prevMsg || prevMsg.senderId !== msg.senderId) && (
                    <div className="text-xs font-bold text-wa-teal mb-0.5">{sender?.name}</div>
                  )}

                  {/* Message Content */}
                  <div className="relative">
                    <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-gray-400' : ''}`}>
                        {msg.text}
                    </p>

                    {/* Message Action (Delete) */}
                    {!msg.deleted && isMe && (
                        <div className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                                onClick={() => deleteMessage(msg.id)}
                                className="text-gray-400 hover:text-red-500 p-1"
                                title="Mesajı sil"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px] text-wa-gray leading-none">
                      {format(msg.timestamp, 'HH:mm', { locale: tr })}
                    </span>
                    {isMe && (
                      <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                        {msg.status === 'read' ? '✓✓' : '✓'}
                      </span>
                    )}
                  </div>

                  {/* Reactions */}
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <div
                            key={emoji}
                            onClick={() => toggleReaction(msg.id, emoji)}
                            className={`text-xs bg-white/60 rounded-full px-1.5 py-0.5 border border-gray-100 cursor-pointer hover:bg-white transition-colors ${userIds.includes(currentUser?.id || '') ? 'border-wa-green bg-white' : ''}`}
                        >
                          {emoji} {userIds.length > 1 && <span className="ml-0.5 font-medium">{userIds.length}</span>}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quick Reaction Menu (Simulated) */}
                  {!msg.deleted && (
                      <div className="absolute top-0 right-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white rounded-full px-2 py-1 shadow-md border border-gray-200">
                          {['❤️', '👍', '😂', '😮'].map(emoji => (
                              <button
                                key={emoji}
                                onClick={() => toggleReaction(msg.id, emoji)}
                                className="hover:scale-125 transition-transform"
                              >
                                {emoji}
                              </button>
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
