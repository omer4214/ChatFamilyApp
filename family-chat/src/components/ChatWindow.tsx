'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X, Trash2, Smile, ArrowLeft } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday, startOfDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, addReaction, setActiveChat } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [windowSearchQuery, setWindowSearchQuery] = useState('');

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
  });

  const filteredMessages = windowSearchQuery
    ? chatMessages.filter(m => m.text.toLowerCase().includes(windowSearchQuery.toLowerCase()))
    : chatMessages;

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { [key: string]: Message[] } = {};
    messages.forEach((msg) => {
      const date = startOfDay(msg.timestamp).toISOString();
      if (!groups[date]) groups[date] = [];
      groups[date].push(msg);
    });
    return groups;
  };

  const groupedMessages = groupMessagesByDate(filteredMessages);

  const getDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  const reactionEmojis = ['❤️', '😂', '😮', '😢', '🙏', '👍'];

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        {!isSearching ? (
          <>
            <div className="flex items-center">
              <div className="md:hidden mr-3 cursor-pointer text-wa-gray" onClick={() => setActiveChat(null)}>
                <ArrowLeft size={20} />
              </div>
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
              <Search size={20} className="cursor-pointer" onClick={() => setIsSearching(true)} />
              <MoreVertical size={20} className="cursor-pointer" />
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center gap-4 animate-in fade-in slide-in-from-right-4 duration-200">
            <X size={20} className="text-wa-gray cursor-pointer" onClick={() => { setIsSearching(false); setWindowSearchQuery(''); }} />
            <div className="flex-1 bg-white rounded-lg px-3 py-1.5 flex items-center border border-wa-border/50">
               <input
                type="text"
                placeholder="Mesajlarda ara"
                className="w-full outline-none text-sm"
                value={windowSearchQuery}
                onChange={(e) => setWindowSearchQuery(e.target.value)}
                autoFocus
               />
            </div>
          </div>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 md:py-6 z-10 space-y-4 scroll-smooth">
        {Object.entries(groupedMessages).map(([date, msgs]) => (
          <React.Fragment key={date}>
            <div className="flex justify-center my-4">
              <div className="bg-white px-3 py-1.5 rounded-md shadow-sm text-[11px] font-medium text-wa-gray uppercase">
                {getDateLabel(date)}
              </div>
            </div>
            {msgs.map((msg) => {
              const isMe = msg.senderId === currentUser?.id;
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} group mb-1`}>
                  <div
                    className={`p-2 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative ${
                      isMe
                        ? 'bg-wa-outgoing rounded-tr-none'
                        : 'bg-wa-incoming rounded-tl-none'
                    } ${msg.deleted ? 'italic text-wa-gray/70' : ''}`}
                  >
                    {!isMe && activeChat.isGroup && (
                      <div className="text-[13px] font-medium text-wa-teal mb-0.5">
                        {msg.senderName}
                      </div>
                    )}
                    <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">{msg.text}</p>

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

                    {/* Reactions Display */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className={`absolute -bottom-3 ${isMe ? 'right-0' : 'left-0'} flex gap-0.5 bg-white rounded-full px-1 py-0.5 shadow-sm border border-gray-100`}>
                        {Object.entries(msg.reactions).map(([emoji, users]) => (
                          <span key={emoji} className="text-[12px]" title={`${users.length} kişi`}>
                            {emoji}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Overlay */}
                    {!msg.deleted && (
                      <div className={`absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-inherit px-1 rounded`}>
                        <div className="relative group/emoji">
                           <Smile size={14} className="text-wa-gray cursor-pointer hover:text-wa-teal" />
                           <div className="absolute bottom-full right-0 mb-2 hidden group-hover/emoji:flex bg-white rounded-full shadow-lg border p-1 gap-1 z-30">
                              {reactionEmojis.map(emoji => (
                                <span
                                  key={emoji}
                                  className="cursor-pointer hover:scale-125 transition-transform p-1"
                                  onClick={() => addReaction(msg.id, emoji)}
                                >
                                  {emoji}
                                </span>
                              ))}
                           </div>
                        </div>
                        {isMe && (
                           <Trash2 size={14} className="text-wa-gray cursor-pointer hover:text-red-500" onClick={() => deleteMessage(msg.id)} />
                        )}
                      </div>
                    )}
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
