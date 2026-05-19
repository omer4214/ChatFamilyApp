'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronDown, Trash2 } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

const REACTIONS = ['❤️', '😂', '😮', '😢', '🙏', '👍'];

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredMessage, setHoveredMessage] = useState<string | null>(null);
  const [showReactions, setShowReactions] = useState<string | null>(null);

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
          <div className="text-8xl mb-6">🏠</div>
          <h2 className="text-3xl font-light text-gray-600 mb-2">Aile Sohbeti</h2>
          <p className="text-wa-gray text-[14px] max-w-sm mx-auto">
            Uçtan uca şifreli mesajlarınızla ailenizle her an iletişimde kalın. Telefon numarası gerekmez.
          </p>
        </div>
        <div className="absolute bottom-8 flex items-center gap-2 text-wa-gray text-xs">
            <span className="w-3 h-3 bg-gray-300 rounded-full flex items-center justify-center text-[8px]">🔒</span>
            Uçtan uca şifreli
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
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  // Group messages by date
  const groupedMessages: { [date: string]: Message[] } = {};
  chatMessages.forEach((msg) => {
    const dateKey = format(msg.timestamp, 'yyyy-MM-dd');
    if (!groupedMessages[dateKey]) groupedMessages[dateKey] = [];
    groupedMessages[dateKey].push(msg);
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
            backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")',
            backgroundSize: '400px'
        }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center cursor-pointer">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl shadow-sm">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium text-[16px]">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-teal font-medium">yazıyor...</span>
              ) : (
                activeChat.isGroup
                    ? users.filter(u => !u.isGroup).map(u => u.name).slice(0, 3).join(', ') + '...'
                    : activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30'
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-5 text-wa-gray">
          <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer transition-colors">
            <Video size={20} />
          </div>
          <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer transition-colors">
            <Phone size={20} />
          </div>
          <div className="w-[1px] h-5 bg-wa-border my-auto"></div>
          <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer transition-colors">
            <Search size={20} />
          </div>
          <div className="p-2 hover:bg-wa-border/30 rounded-full cursor-pointer transition-colors">
            <MoreVertical size={20} />
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 z-10 flex flex-col">
        {Object.keys(groupedMessages).map((dateKey) => (
          <React.Fragment key={dateKey}>
            <div className="flex justify-center my-4">
              <span className="bg-white/80 px-3 py-1.5 rounded-lg text-[12px] text-wa-gray shadow-sm uppercase font-medium">
                {formatMessageDate(groupedMessages[dateKey][0].timestamp)}
              </span>
            </div>
            {groupedMessages[dateKey].map((msg) => {
              const isMe = msg.senderId === currentUser?.id;
              const sender = users.find(u => u.id === msg.senderId);

              return (
                <div
                    key={msg.id}
                    className={`flex mb-2 group ${isMe ? 'justify-end' : 'justify-start'}`}
                    onMouseEnter={() => setHoveredMessage(msg.id)}
                    onMouseLeave={() => {
                        setHoveredMessage(null);
                        setShowReactions(null);
                    }}
                >
                  <div
                    className={`px-2 py-1.5 rounded-lg shadow-sm max-w-[70%] min-w-[80px] relative transition-all ${
                      isMe
                        ? 'bg-wa-outgoing rounded-tr-none'
                        : 'bg-wa-incoming rounded-tl-none'
                    }`}
                  >
                    {!isMe && activeChat.isGroup && sender && (
                        <div className="text-[13px] font-bold mb-1" style={{ color: `hsl(${parseInt(sender.id) * 40 || 160}, 70%, 40%)` }}>
                            {sender.name}
                        </div>
                    )}

                    <div className="flex items-start justify-between gap-4">
                        <p className={`text-[14.2px] leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-wa-gray' : ''}`}>
                            {msg.text}
                        </p>

                        {hoveredMessage === msg.id && !msg.deleted && (
                            <div className="relative">
                                <ChevronDown
                                    size={16}
                                    className="text-wa-gray cursor-pointer hover:text-black"
                                    onClick={() => setShowReactions(showReactions === msg.id ? null : msg.id)}
                                />
                                {showReactions === msg.id && (
                                    <div className={`absolute top-6 z-50 bg-white shadow-xl rounded-lg p-2 flex gap-2 border border-wa-border animate-in fade-in zoom-in duration-100 ${isMe ? 'right-0' : 'left-0'}`}>
                                        <div className="flex gap-2">
                                            {REACTIONS.map(emoji => (
                                                <span
                                                    key={emoji}
                                                    className="cursor-pointer hover:scale-125 transition-transform text-xl"
                                                    onClick={() => {
                                                        reactToMessage(msg.id, emoji);
                                                        setShowReactions(null);
                                                    }}
                                                >
                                                    {emoji}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="w-[1px] h-6 bg-wa-border mx-1"></div>
                                        <Trash2
                                            size={20}
                                            className="text-red-500 cursor-pointer hover:bg-red-50 p-0.5 rounded"
                                            onClick={() => {
                                                deleteMessage(msg.id);
                                                setShowReactions(null);
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-end gap-1.5 mt-1 select-none">
                       <span className="text-[10px] text-wa-gray leading-none">
                        {format(msg.timestamp, 'HH:mm', { locale: tr })}
                      </span>
                      {isMe && !msg.deleted && (
                        <span className={`text-[16px] leading-none ${msg.status === 'read' ? 'text-blue-400 font-bold' : 'text-wa-gray'}`}>
                          {msg.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>

                    {/* Reactions Display */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                        <div className={`absolute -bottom-3 ${isMe ? 'left-1' : 'right-1'} flex bg-white rounded-full px-1 py-0.5 shadow-sm border border-wa-border gap-0.5`}>
                            {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                                <span key={emoji} title={userIds.length.toString()} className="text-[12px]">
                                    {emoji} {userIds.length > 1 && <span className="text-[10px] text-wa-gray">{userIds.length}</span>}
                                </span>
                            ))}
                        </div>
                    )}
                  </div>
                </div>
              );
            })}
          </React.Fragment>
        ))}
        {isTyping && (
          <div className="flex justify-start mb-2">
             <div className="bg-wa-incoming p-2.5 rounded-lg rounded-tl-none shadow-sm">
                <div className="flex gap-1.5 items-center px-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-duration:0.8s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-duration:0.8s] [animation-delay:0.4s]"></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} className="h-4 shrink-0" />
      </div>

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}
