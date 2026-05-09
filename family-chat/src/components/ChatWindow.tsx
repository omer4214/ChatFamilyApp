'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronDown, Trash2, Smile, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hoveredMessageId, setHoveredMessageId] = useState<string | null>(null);
  const [showOptionsId, setShowOptionsId] = useState<string | null>(null);
  const [showReactionsId, setShowReactionsId] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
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

  const isGroup = 'isGroup' in activeChat;
  let chatMessages = messages.filter((m) =>
    isGroup ? m.receiverId === activeChat.id : (
      (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
      (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
    )
  );

  if (chatSearchQuery) {
    chatMessages = chatMessages.filter(m =>
      m.text.toLowerCase().includes(chatSearchQuery.toLowerCase())
    );
  }

  const renderDateSeparator = (date: Date) => {
    let label = format(date, 'd MMMM yyyy', { locale: tr });
    if (isToday(date)) label = 'BUGÜN';
    else if (isYesterday(date)) label = 'DÜN';

    return (
      <div className="flex justify-center my-4">
        <div className="bg-white/80 px-3 py-1 rounded-md text-[12.5px] text-wa-gray shadow-sm uppercase">
          {label}
        </div>
      </div>
    );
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
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search
            size={20}
            className={`cursor-pointer ${isSearchOpen ? 'text-wa-green' : ''}`}
            onClick={() => {
              setIsSearchOpen(!isSearchOpen);
              if (isSearchOpen) setChatSearchQuery('');
            }}
          />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* In-chat Search Bar */}
      {isSearchOpen && (
        <div className="bg-white border-b border-wa-border/50 p-2 flex items-center gap-2 z-20 animate-in slide-in-from-top duration-200">
           <div className="bg-wa-bg flex-1 flex items-center px-3 py-1.5 rounded-lg">
            <Search size={18} className="text-wa-gray mr-4" />
            <input
              type="text"
              placeholder="Mesajlarda ara"
              className="bg-transparent outline-none text-sm w-full"
              value={chatSearchQuery}
              onChange={(e) => setChatSearchQuery(e.target.value)}
              autoFocus
            />
            {chatSearchQuery && (
               <X
                size={18}
                className="text-wa-gray cursor-pointer ml-2"
                onClick={() => setChatSearchQuery('')}
               />
            )}
          </div>
          <X
            size={20}
            className="text-wa-gray cursor-pointer"
            onClick={() => { setIsSearchOpen(false); setChatSearchQuery(''); }}
          />
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateSeparator = index === 0 || !isSameDay(msg.timestamp, chatMessages[index - 1].timestamp);

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && renderDateSeparator(msg.timestamp)}
              <div
                className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-1`}
                onMouseEnter={() => setHoveredMessageId(msg.id)}
                onMouseLeave={() => {
                  setHoveredMessageId(null);
                  setShowOptionsId(null);
                  setShowReactionsId(null);
                }}
              >
                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[70%] relative ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {/* Dropdown Toggle */}
                  {!msg.deleted && (hoveredMessageId === msg.id || showOptionsId === msg.id) && (
                    <button
                      onClick={() => setShowOptionsId(showOptionsId === msg.id ? null : msg.id)}
                      className="absolute right-1 top-1 text-wa-gray/60 hover:text-wa-gray z-20"
                    >
                      <ChevronDown size={18} />
                    </button>
                  )}

                  {/* Options Menu */}
                  {showOptionsId === msg.id && (
                    <div className="absolute right-0 top-7 bg-white shadow-lg rounded py-1 z-30 min-w-[150px] border border-gray-100">
                      <button
                         onClick={() => { setShowReactionsId(msg.id); setShowOptionsId(null); }}
                         className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center gap-2"
                      >
                        <Smile size={16} /> Tepki ver
                      </button>
                      {isMe && (
                        <button
                          onClick={() => { deleteMessage(msg.id); setShowOptionsId(null); }}
                          className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-500 flex items-center gap-2"
                        >
                          <Trash2 size={16} /> Mesajı sil
                        </button>
                      )}
                    </div>
                  )}

                  {/* Reactions Picker */}
                  {showReactionsId === msg.id && (
                    <div className="absolute left-0 -top-10 bg-white shadow-lg rounded-full px-2 py-1 flex gap-2 z-30 border border-gray-100 animate-in fade-in zoom-in duration-200">
                      {['👍', '❤️', '😂', '😮', '😢', '🙏'].map(emoji => (
                        <button
                          key={emoji}
                          onClick={() => { reactToMessage(msg.id, emoji); setShowReactionsId(null); }}
                          className="hover:scale-125 transition-transform text-lg"
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                  )}

                  {isGroup && !isMe && (
                    <div className="text-[13px] font-medium mb-1 text-wa-teal">
                      {users.find(u => u.id === msg.senderId)?.name}
                    </div>
                  )}
                  <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-wa-gray/70' : ''}`}>
                    {msg.text}
                  </p>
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

                  {/* Reactions Display */}
                  {msg.reactions && msg.reactions.length > 0 && (
                    <div className="absolute -bottom-3 left-2 flex -space-x-1">
                       <div className="bg-white rounded-full shadow-sm border border-gray-100 px-1 py-0.5 flex items-center text-[12px] gap-0.5">
                          {Array.from(new Set(msg.reactions.map(r => r.emoji))).slice(0, 3).map(emoji => (
                            <span key={emoji}>{emoji}</span>
                          ))}
                          {msg.reactions.length > 1 && <span className="text-gray-500 ml-0.5">{msg.reactions.length}</span>}
                       </div>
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
