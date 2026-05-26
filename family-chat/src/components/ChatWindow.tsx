'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ArrowLeft, Smile, Trash2, X } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, setActiveChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users } = useChat();
  const [showSearch, setShowSearch] = useState(false);
  const [inChatSearch, setInChatSearch] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  const chatMessages = messages.filter(
    (m) =>
      activeChat.isGroup
        ? m.receiverId === activeChat.id
        : (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
          (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
  );

  const filteredChatMessages = inChatSearch
    ? chatMessages.filter(m => m.text.toLowerCase().includes(inChatSearch.toLowerCase()))
    : chatMessages;

  const renderDateSeparator = (date: Date) => {
    let label = format(date, 'd MMMM yyyy', { locale: tr });
    if (isToday(date)) label = 'Bugün';
    else if (isYesterday(date)) label = 'Dün';

    return (
      <div className="flex justify-center my-4">
        <div className="bg-white px-3 py-1.5 rounded-md shadow-sm text-xs uppercase text-wa-gray">
          {label}
        </div>
      </div>
    );
  };

  const getSenderName = (senderId: string) => {
    if (senderId === currentUser?.id) return 'Sen';
    return users.find(u => u.id === senderId)?.name || 'Bilinmeyen';
  };

  return (
    <div className={`flex-1 flex flex-col h-full bg-[#efeae2] relative ${!activeChat && 'hidden md:flex'}`}>
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center flex-1 min-w-0">
          <button
            className="md:hidden mr-2 text-wa-gray"
            onClick={() => setActiveChat(null)}
          >
            <ArrowLeft size={24} />
          </button>
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl shrink-0 overflow-hidden">
            {activeChat.avatar}
          </div>
          <div className="ml-3 truncate">
            <div className="font-medium truncate">{activeChat.name}</div>
            <div className="text-xs text-wa-gray truncate">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.isGroup
                  ? users.filter(u => !u.isGroup).map(u => u.name).join(', ')
                  : (activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 text-wa-gray items-center">
          <div className="flex gap-4 md:gap-6">
            <Video size={20} className="cursor-pointer hidden sm:block" />
            <Phone size={20} className="cursor-pointer hidden sm:block" />
          </div>
          <div className="w-[1px] h-5 bg-wa-border mx-1 hidden sm:block"></div>
          <Search
            size={20}
            className={`cursor-pointer ${showSearch ? 'text-wa-teal' : ''}`}
            onClick={() => setShowSearch(!showSearch)}
          />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* In-chat search bar */}
      {showSearch && (
        <div className="bg-white p-2 z-20 border-b border-wa-border flex items-center gap-2">
           <div className="bg-wa-bg flex-1 flex items-center px-3 py-1.5 rounded-lg">
              <Search size={18} className="text-wa-gray mr-4" />
              <input
                type="text"
                placeholder="Mesajlarda ara"
                className="bg-transparent outline-none text-sm w-full"
                value={inChatSearch}
                onChange={(e) => setInChatSearch(e.target.value)}
                autoFocus
              />
              {inChatSearch && <X size={18} className="text-wa-gray cursor-pointer" onClick={() => setInChatSearch('')} />}
           </div>
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-10 md:py-4 z-10 space-y-1">
        {filteredChatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateSeparator = index === 0 || !isSameDay(msg.timestamp, filteredChatMessages[index - 1].timestamp);

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && renderDateSeparator(msg.timestamp)}
              <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} group mb-1`}>
                <div
                  className={`p-2 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {!isMe && activeChat.isGroup && (
                    <div className="text-[12.5px] font-medium text-wa-teal mb-0.5">
                      {getSenderName(msg.senderId)}
                    </div>
                  )}

                  <div className="flex flex-col">
                    <p className={`text-[14.5px] leading-relaxed whitespace-pre-wrap pr-10 ${msg.deleted ? 'italic text-wa-gray/70' : ''}`}>
                      {msg.text}
                    </p>
                    <div className="flex items-center justify-end gap-1 mt-0.5 h-3">
                       <span className="text-[10px] text-wa-gray">
                        {format(msg.timestamp, 'HH:mm', { locale: tr })}
                      </span>
                      {isMe && !msg.deleted && (
                        <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400' : 'text-wa-gray'}`}>
                          {msg.status === 'read' ? '✓✓' : '✓'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Message Actions (Reactions & Delete) */}
                  {!msg.deleted && (
                    <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity bg-inherit rounded-bl-lg pl-1 flex gap-1">
                       <div className="relative group/emoji">
                          <Smile size={16} className="text-wa-gray cursor-pointer hover:text-wa-teal" />
                          <div className="absolute bottom-full right-0 mb-2 bg-white shadow-xl rounded-full p-1.5 hidden group-hover/emoji:flex gap-1.5 border border-wa-border z-50">
                            {['❤️', '😂', '😮', '😢', '🙏', '👍'].map(emoji => (
                              <span
                                key={emoji}
                                className="cursor-pointer hover:scale-125 transition-transform"
                                onClick={() => reactToMessage(msg.id, emoji)}
                              >
                                {emoji}
                              </span>
                            ))}
                          </div>
                       </div>
                       {isMe && (
                         <Trash2
                           size={16}
                           className="text-wa-gray cursor-pointer hover:text-red-500"
                           onClick={() => deleteMessage(msg.id)}
                         />
                       )}
                    </div>
                  )}

                  {/* Display Reactions */}
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="absolute -bottom-2 right-2 bg-white border border-wa-border rounded-full px-1 py-0.5 flex gap-1 shadow-sm text-[11px]">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <span key={emoji} title={userIds.length.toString()}>
                          {emoji} {userIds.length > 1 && userIds.length}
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
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}
