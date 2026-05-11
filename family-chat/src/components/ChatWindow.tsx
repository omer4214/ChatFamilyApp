'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, users, reactToMessage, deleteMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');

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

  const isGroup = 'memberIds' in activeChat;

  const chatMessages = messages.filter((m) =>
    isGroup
      ? m.groupId === activeChat.id
      : (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
        (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
  ).filter(m =>
    chatSearchQuery === '' || m.text.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  const getDayLabel = (date: Date) => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return 'BUGÜN';
    } else if (format(date, 'yyyy-MM-dd') === format(yesterday, 'yyyy-MM-dd')) {
      return 'DÜN';
    }
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-10 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center">
          <div className={`w-10 h-10 ${isGroup ? 'bg-wa-teal text-white' : 'bg-gray-300'} rounded-full flex items-center justify-center text-xl`}>
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                isGroup ? 'Siz, Annem, Babam...' : ('online' in activeChat && activeChat.online) ? 'çevrimiçi' : 'son görülme bugün 14:30'
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray items-center">
          {isSearching ? (
            <div className="flex items-center bg-white rounded-lg px-2 py-1 border border-wa-border">
              <input
                type="text"
                placeholder="Mesajlarda ara..."
                className="outline-none text-sm w-32 md:w-48"
                value={chatSearchQuery}
                onChange={(e) => setChatSearchQuery(e.target.value)}
                autoFocus
              />
              <button onClick={() => { setIsSearching(false); setChatSearchQuery(''); }} className="ml-2 text-xs font-bold">X</button>
            </div>
          ) : (
            <>
              <Video size={20} className="cursor-pointer" />
              <Phone size={20} className="cursor-pointer" />
              <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
              <Search size={20} className="cursor-pointer" onClick={() => setIsSearching(true)} />
            </>
          )}
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateSeparator =
            index === 0 ||
            format(chatMessages[index-1].timestamp, 'yyyy-MM-dd') !== format(msg.timestamp, 'yyyy-MM-dd');

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && (
                <div className="flex justify-center my-4">
                  <div className="bg-white px-3 py-1.5 rounded-lg shadow-sm text-[12.5px] text-wa-gray uppercase">
                    {getDayLabel(msg.timestamp)}
                  </div>
                </div>
              )}
              <div
                className={`flex ${isMe ? 'justify-end' : 'justify-start'} group/msg relative`}
                onMouseEnter={() => setHoveredMessageId(msg.id)}
                onMouseLeave={() => {
                  setHoveredMessageId(null);
                }}
              >
                {!msg.deleted && hoveredMessageId === msg.id && (
                  <div className={`absolute -top-8 ${isMe ? 'right-0' : 'left-0'} flex gap-1 bg-white shadow-md rounded-full p-1 z-20 transition-all`}>
                    <div className="flex gap-1 border-r border-gray-100 pr-1 mr-1">
                      {['❤️', '👍', '😂', '😮', '😢', '🙏'].map(emoji => (
                        <button
                          key={emoji}
                          onClick={() => {
                            reactToMessage(msg.id, msg.reactions?.[currentUser?.id || ''] === emoji ? null : emoji);
                          }}
                          className="hover:scale-125 transition-transform px-1"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                    {isMe && (
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="text-wa-gray hover:text-red-500 transition-colors p-1"
                        title="Sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                )}

                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[70%] relative mb-1 ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {isGroup && !isMe && (
                    <div
                      className="text-[13px] font-bold mb-1"
                      style={{ color: `hsl(${(parseInt(msg.senderId) * 137) % 360}, 70%, 40%)` }}
                    >
                      {users.find(u => u.id === msg.senderId)?.name || 'Bilinmeyen'}
                    </div>
                  )}
                  <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-wa-gray' : ''}`}>
                    {msg.text}
                  </p>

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

                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="absolute -bottom-3 left-2 flex -space-x-1 bg-white rounded-full px-1 shadow-sm border border-gray-100">
                      {Object.entries(msg.reactions).map(([userId, emoji]) => (
                        <span key={userId} title={users.find(u => u.id === userId)?.name || 'Siz'} className="text-[12px]">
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
