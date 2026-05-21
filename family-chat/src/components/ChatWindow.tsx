'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, Smile, Trash2, ChevronDown } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, users, reactToMessage, deleteMessage } = useChat();
  const [hoveredMessage, setHoveredMessage] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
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
        <div className="flex gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1">
        {chatMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const sender = users.find(u => u.id === msg.senderId);

          const showDateSeparator = index === 0 || !isSameDay(msg.timestamp, chatMessages[index - 1].timestamp);
          let dateStr = format(msg.timestamp, 'd MMMM yyyy', { locale: tr });
          if (isToday(msg.timestamp)) dateStr = 'BUGÜN';
          else if (isYesterday(msg.timestamp)) dateStr = 'DÜN';

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && (
                <div className="flex justify-center my-4">
                  <div className="bg-white/90 px-3 py-1.5 rounded-lg text-xs text-wa-gray shadow-sm uppercase">
                    {dateStr}
                  </div>
                </div>
              )}
            <div
              className={`flex ${isMe ? 'justify-end' : 'justify-start'} group/msg relative`}
              onMouseEnter={() => setHoveredMessage(msg.id)}
              onMouseLeave={() => {
                setHoveredMessage(null);
                setShowEmojiPicker(null);
              }}
            >
              <div
                className={`p-2 rounded-lg shadow-sm max-w-[70%] relative mb-1 ${
                  isMe
                    ? 'bg-wa-outgoing rounded-tr-none'
                    : 'bg-wa-incoming rounded-tl-none'
                } ${msg.deleted ? 'opacity-70 italic' : ''}`}
              >
                {/* Message Action Menu Trigger */}
                {hoveredMessage === msg.id && !msg.deleted && (
                  <div className="absolute top-1 right-1 z-20 cursor-pointer text-wa-gray hover:text-gray-600 transition-opacity"
                       onClick={() => setActiveMenu(activeMenu === msg.id ? null : msg.id)}>
                    <ChevronDown size={18} />
                  </div>
                )}

                {/* Action Menu */}
                {activeMenu === msg.id && (
                  <div className="absolute right-0 top-8 z-40 bg-white shadow-xl rounded-md py-2 w-40 animate-in fade-in slide-in-from-top-1">
                    <button className="w-full text-left px-4 py-2 hover:bg-wa-bg text-sm flex items-center gap-3"
                            onClick={() => { deleteMessage(msg.id); setActiveMenu(null); }}>
                      <Trash2 size={16} /> Mesajı sil
                    </button>
                    <button className="w-full text-left px-4 py-2 hover:bg-wa-bg text-sm">Yanıtla</button>
                    <button className="w-full text-left px-4 py-2 hover:bg-wa-bg text-sm">İlet</button>
                  </div>
                )}

                {/* Emoji Picker Shortcut */}
                {hoveredMessage === msg.id && !msg.deleted && (
                  <div className={`absolute top-0 ${isMe ? '-left-8' : '-right-8'} z-20 bg-white rounded-full shadow-md p-1 cursor-pointer text-wa-gray hover:text-wa-teal`}
                       onClick={() => setShowEmojiPicker(showEmojiPicker === msg.id ? null : msg.id)}>
                    <Smile size={18} />
                  </div>
                )}

                {showEmojiPicker === msg.id && (
                  <div className={`absolute -top-10 ${isMe ? 'left-0' : 'right-0'} z-30 bg-white shadow-xl rounded-full px-2 py-1 flex gap-2 animate-in fade-in zoom-in duration-200`}>
                    {['❤️', '👍', '😂', '😮', '😢', '🙏'].map(emoji => (
                      <span key={emoji} className="cursor-pointer hover:scale-125 transition-transform" onClick={() => {
                        reactToMessage(msg.id, emoji);
                        setShowEmojiPicker(null);
                      }}>{emoji}</span>
                    ))}
                  </div>
                )}

                {activeChat.isGroup && !isMe && (
                  <div className="text-xs font-bold text-wa-teal mb-1">
                    {sender?.name}
                  </div>
                )}
                <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                {/* Reactions Display */}
                {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                  <div className="absolute -bottom-2 right-2 flex bg-white rounded-full px-1 shadow-sm border border-wa-border/50 gap-0.5">
                    {Object.entries(msg.reactions).map(([emoji, users]) => (
                      <span key={emoji} className="text-[10px]">{emoji} <span className="text-[8px] text-wa-gray">{users.length > 1 ? users.length : ''}</span></span>
                    ))}
                  </div>
                )}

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
