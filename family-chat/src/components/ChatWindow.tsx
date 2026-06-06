'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { MoreVertical, Search, Phone, Video, ArrowLeft, Trash2, X, Mic, VideoOff, PhoneOff } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

const REACTIONS = ['❤️', '😂', '😮', '😢', '🙏', '👍'];

export default function ChatWindow() {
  const { activeChat, setActiveChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users, callType, setCallType } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const chatMessages = useMemo(() => {
    if (!activeChat) return [];
    return messages
      .filter(
        (m) =>
          activeChat.isGroup
            ? m.receiverId === activeChat.id
            : (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
              (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
      )
      .filter((m) =>
        chatSearchQuery
          ? m.text.toLowerCase().includes(chatSearchQuery.toLowerCase())
          : true
      );
  }, [messages, activeChat, currentUser, chatSearchQuery]);

  const groupedMessages = useMemo(() => {
    const groups: { [date: string]: Message[] } = {};
    chatMessages.forEach((msg) => {
      const dateKey = format(msg.timestamp, 'yyyy-MM-dd');
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(msg);
    });
    return groups;
  }, [chatMessages]);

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

  const formatMessageDate = (date: Date) => {
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  return (
    <div className={`flex-1 flex flex-col h-full bg-[#efeae2] relative ${activeChat ? 'flex' : 'hidden md:flex'}`}>
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none bg-repeat"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
        {!showSearch ? (
          <>
            <div className="flex items-center">
              <ArrowLeft className="md:hidden mr-2 cursor-pointer text-wa-gray" onClick={() => setActiveChat(null)} />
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
            <div className="flex gap-6 text-wa-gray items-center">
              <Video size={20} className="hidden sm:block cursor-pointer hover:text-wa-teal" onClick={() => setCallType('video')} />
              <Phone size={20} className="hidden sm:block cursor-pointer hover:text-wa-teal" onClick={() => setCallType('voice')} />
              <div className="hidden sm:block w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
              <Search size={20} className="cursor-pointer" onClick={() => setShowSearch(true)} />
              <MoreVertical size={20} className="cursor-pointer" />
            </div>
          </>
        ) : (
          <div className="flex items-center w-full bg-white rounded-lg px-3 py-1.5 shadow-sm">
            <X size={20} className="text-wa-gray cursor-pointer mr-3" onClick={() => {
              setShowSearch(false);
              setChatSearchQuery('');
            }} />
            <input
              type="text"
              placeholder="Mesajlarda ara"
              className="bg-transparent outline-none text-sm w-full"
              autoFocus
              value={chatSearchQuery}
              onChange={(e) => setChatSearchQuery(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 z-10" onClick={() => setActiveMenu(null)}>
        {Object.keys(groupedMessages).map((dateKey) => (
          <div key={dateKey}>
            <div className="flex justify-center my-4">
              <span className="bg-[#d1d7db]/50 text-wa-gray text-[12px] px-3 py-1 rounded shadow-sm">
                {formatMessageDate(new Date(dateKey))}
              </span>
            </div>
            {groupedMessages[dateKey].map((msg) => {
              const isMe = msg.senderId === currentUser?.id;
              const sender = users.find(u => u.id === msg.senderId);

              return (
                <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-1`}>
                  <div
                    className={`p-1.5 rounded-lg shadow-sm max-w-[85%] sm:max-w-[70%] relative ${
                      isMe
                        ? 'bg-wa-outgoing rounded-tr-none'
                        : 'bg-wa-incoming rounded-tl-none'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!msg.deleted) setActiveMenu(activeMenu === msg.id ? null : msg.id);
                    }}
                  >
                    {!isMe && activeChat.isGroup && sender && (
                      <div className="text-[13px] font-medium text-wa-teal mb-0.5 px-1">
                        {sender.name}
                      </div>
                    )}

                    {msg.image && !msg.deleted && (
                      <div className="mb-1 rounded overflow-hidden">
                        <img src={msg.image} alt="Sent image" className="max-w-full h-auto max-h-80 object-contain" />
                      </div>
                    )}

                    <div className="flex items-start">
                      {msg.text && (
                        <p className={`text-[14.5px] px-1 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-wa-gray/60' : ''}`}>
                          {msg.text}
                        </p>
                      )}
                      <div className={`flex items-center justify-end gap-1 mt-2 ml-4 shrink-0 self-end ${!msg.text ? 'absolute bottom-1 right-1 bg-black/20 px-1 rounded text-white' : ''}`}>
                         <span className="text-[10px] text-wa-gray leading-none">
                          {format(msg.timestamp, 'HH:mm', { locale: tr })}
                        </span>
                        {isMe && !msg.deleted && (
                          <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                            {msg.status === 'read' ? '✓✓' : '✓'}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Reactions Display */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className="absolute -bottom-3 left-1 flex gap-0.5 bg-white rounded-full px-1 shadow-sm border border-wa-bg">
                        {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                          <span key={emoji} className="text-[12px]" title={`${userIds.length} kişi`}>
                            {emoji}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Quick Actions (Delete/React) */}
                    {activeMenu === msg.id && !msg.deleted && (
                      <div className={`absolute bottom-full mb-2 ${isMe ? 'right-0' : 'left-0'} bg-white shadow-xl rounded-2xl flex p-1.5 z-20 border border-wa-bg items-center`}>
                        <div className="flex gap-1 pr-2 border-r border-wa-bg">
                          {REACTIONS.map(emoji => (
                            <button
                              key={emoji}
                              onClick={(e) => {
                                e.stopPropagation();
                                reactToMessage(msg.id, emoji);
                                setActiveMenu(null);
                              }}
                              className="hover:scale-125 transition-transform px-1 text-lg"
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                        {isMe && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteMessage(msg.id);
                              setActiveMenu(null);
                            }}
                            className="px-2 text-wa-gray hover:text-red-500"
                            title="Mesajı sil"
                          >
                            <Trash2 size={18} />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start mb-4">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Message Input */}
      <MessageInput />

      {/* Call Overlay */}
      {callType && (
        <div className="absolute inset-0 bg-wa-teal-dark z-50 flex flex-col items-center justify-between p-12 text-white">
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-5xl mb-6">
              {activeChat.avatar}
            </div>
            <h2 className="text-3xl font-medium mb-2">{activeChat.name}</h2>
            <p className="text-white/70 uppercase tracking-widest text-sm">
              {callType === 'voice' ? 'SESLİ ARAMA' : 'GÖRÜNTÜLÜ ARAMA'}
            </p>
          </div>

          <div className="flex gap-8 mb-12">
            <div className="flex flex-col items-center gap-2">
              <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                <Mic size={28} />
              </div>
              <span className="text-xs">Sessiz</span>
            </div>
            {callType === 'video' && (
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
                  <VideoOff size={28} />
                </div>
                <span className="text-xs">Kamera</span>
              </div>
            )}
            <div className="flex flex-col items-center gap-2">
              <div
                onClick={() => setCallType(null)}
                className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-600 transition-all transform hover:scale-105"
              >
                <PhoneOff size={28} />
              </div>
              <span className="text-xs">Kapat</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
