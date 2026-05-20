'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, Smile, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, users, reactToMessage, deleteMessage } = useChat();
  const [showReactions, setShowReactions] = useState<string | null>(null);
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

  const renderDateSeparator = (date: Date) => {
    let label = format(date, 'd MMMM yyyy', { locale: tr });
    if (isToday(date)) label = 'Bugün';
    else if (isYesterday(date)) label = 'Dün';

    return (
      <div className="flex justify-center my-4">
        <div className="bg-[#e1f3fb] text-[#54656f] text-xs px-3 py-1.5 rounded-lg shadow-sm uppercase">
          {label}
        </div>
      </div>
    );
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
                activeChat.isGroup ? (
                  users.filter(u => !u.isGroup).map(u => u.name.split(' ')[0]).join(', ')
                ) : (
                  activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30'
                )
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
      <div className="flex-1 overflow-y-auto p-4 md:px-10 z-10">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const prevMsg = index > 0 ? chatMessages[index - 1] : null;
          const showDateSeparator = !prevMsg || format(prevMsg.timestamp, 'yyyy-MM-dd') !== format(msg.timestamp, 'yyyy-MM-dd');

          const sender = users.find(u => u.id === msg.senderId);
          const reactions = msg.reactions || {};

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && renderDateSeparator(msg.timestamp)}
              <div
                className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-1 group relative`}
                onMouseLeave={() => setShowReactions(null)}
              >
                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[70%] min-w-[80px] relative ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  } ${msg.deleted ? 'italic text-gray-500' : ''}`}
                >
                  {!isMe && activeChat.isGroup && (
                    <div className="text-xs font-bold text-wa-teal mb-1">
                      {sender?.name}
                    </div>
                  )}
                  <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Reactions Display */}
                  {Object.keys(reactions).length > 0 && (
                    <div className={`absolute -bottom-2 ${isMe ? 'right-0' : 'left-0'} flex gap-1 bg-white rounded-full px-1 shadow-sm border border-gray-100 z-20`}>
                      {Object.entries(reactions).map(([emoji, userIds]) => (
                        <span key={emoji} className="text-[10px] flex items-center gap-0.5">
                          {emoji} <span className="text-[8px] text-wa-gray">{userIds.length > 1 ? userIds.length : ''}</span>
                        </span>
                      ))}
                    </div>
                  )}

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

                  {/* Message Actions (Hover) */}
                  {!msg.deleted && (
                    <div className={`absolute top-1 ${isMe ? '-left-10' : '-right-10'} hidden group-hover:flex flex-col gap-1`}>
                      <button
                        onClick={() => setShowReactions(msg.id)}
                        className="p-1 hover:bg-black/5 rounded-full text-wa-gray"
                      >
                        <Smile size={16} />
                      </button>
                      {isMe && (
                        <button
                          onClick={() => deleteMessage(msg.id)}
                          className="p-1 hover:bg-black/5 rounded-full text-wa-gray hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  )}

                  {/* Emoji Picker Popup */}
                  {showReactions === msg.id && (
                    <div className={`absolute -top-10 ${isMe ? 'right-0' : 'left-0'} bg-white shadow-xl border rounded-full px-2 py-1 flex gap-2 z-30`}>
                      {['❤️', '👍', '😂', '😮', '😢', '🙏'].map((emoji) => (
                        <button
                          key={emoji}
                          onClick={() => {
                            reactToMessage(msg.id, emoji);
                            setShowReactions(null);
                          }}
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
          <div className="flex justify-start mt-2">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm mb-1">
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
    </div>
  );
}
