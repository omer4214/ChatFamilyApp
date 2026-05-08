'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronDown, Smile, Trash2, X } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, users, addReaction, deleteMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [showChatSearch, setShowChatSearch] = useState(false);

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
      (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
      (m.senderId === activeChat.id && m.receiverId === currentUser?.id) ||
      (activeChat.isGroup && m.receiverId === activeChat.id)
  ).filter(m =>
    chatSearchQuery === '' || m.text.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  const getMessageDateLabel = (date: Date) => {
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  const groupedMessages: { date: string; msgs: Message[] }[] = [];
  chatMessages.forEach((msg) => {
    const dateLabel = getMessageDateLabel(msg.timestamp);
    const lastGroup = groupedMessages[groupedMessages.length - 1];
    if (lastGroup && lastGroup.date === dateLabel) {
      lastGroup.msgs.push(msg);
    } else {
      groupedMessages.push({ date: dateLabel, msgs: [msg] });
    }
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
        {showChatSearch ? (
          <div className="flex items-center w-full gap-4">
            <X size={20} className="text-wa-gray cursor-pointer" onClick={() => { setShowChatSearch(false); setChatSearchQuery(''); }} />
            <input
              type="text"
              placeholder="Mesajlarda ara"
              className="flex-1 bg-transparent outline-none text-sm"
              value={chatSearchQuery}
              onChange={(e) => setChatSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
        ) : (
          <>
            <div className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl ${activeChat.isGroup ? 'bg-wa-teal text-white' : 'bg-gray-300'}`}>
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
              <Search size={20} className="cursor-pointer" onClick={() => setShowChatSearch(true)} />
              <MoreVertical size={20} className="cursor-pointer" />
            </div>
          </>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 md:py-4 z-10 space-y-1 scroll-smooth">
        {groupedMessages.map((group) => (
          <React.Fragment key={group.date}>
            <div className="flex justify-center my-4">
              <span className="bg-white px-3 py-1.5 rounded-lg shadow-sm text-[12.5px] text-wa-gray uppercase font-medium">
                {group.date}
              </span>
            </div>
            {group.msgs.map((msg) => {
              const isMe = msg.senderId === currentUser?.id;
              const sender = users.find(u => u.id === msg.senderId);

              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} group relative`}>
                  <div
                    className={`p-2 rounded-lg shadow-sm max-w-[70%] relative mb-0.5 ${
                      isMe
                        ? 'bg-wa-outgoing rounded-tr-none'
                        : 'bg-wa-incoming rounded-tl-none'
                    }`}
                  >
                    {!isMe && activeChat.isGroup && (
                      <div className="text-[13px] font-bold mb-1" style={{ color: `hsl(${parseInt(msg.senderId) * 60 % 360}, 70%, 40%)` }}>
                        {sender?.name}
                      </div>
                    )}
                    <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.isDeleted ? 'text-gray-400 italic' : ''}`}>
                      {msg.text}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-0.5">
                       <span className="text-[10px] text-wa-gray leading-none uppercase">
                        {format(msg.timestamp, 'HH:mm', { locale: tr })}
                      </span>
                      {isMe && !msg.isDeleted && (
                        <span className={`text-[15px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                          {msg.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>

                    {/* Reactions Display */}
                    {msg.reactions && msg.reactions.length > 0 && (
                      <div className="absolute -bottom-2 -left-1 flex gap-0.5 bg-white rounded-full shadow-sm px-1 py-0.5 border border-wa-border text-[12px] z-20">
                        {Array.from(new Set(msg.reactions.map(r => r.emoji))).map(emoji => (
                          <span key={emoji}>{emoji}</span>
                        ))}
                        {msg.reactions.length > 1 && <span className="ml-0.5 text-wa-gray">{msg.reactions.length}</span>}
                      </div>
                    )}

                    {/* Context Menu Trigger (Desktop) */}
                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-wa-gray">
                       <ChevronDown size={18} />
                    </div>
                  </div>

                  {/* Quick Action Overlay (Simplified for this exercise) */}
                  <div className="hidden group-hover:flex items-center gap-2 px-2">
                     <Smile size={16} className="text-wa-gray cursor-pointer hover:text-wa-teal" onClick={() => addReaction(msg.id, '❤️')} />
                     {isMe && !msg.isDeleted && <Trash2 size={16} className="text-wa-gray cursor-pointer hover:text-red-500" onClick={() => deleteMessage(msg.id)} />}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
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
