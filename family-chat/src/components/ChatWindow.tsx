'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronDown } from 'lucide-react';
import { useChat, User } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [msgSearchQuery, setMsgSearchQuery] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);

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
          <div className="text-6xl mb-6 animate-bounce">💬</div>
          <h2 className="text-3xl font-light text-gray-600 mb-2">Web için Aile Sohbeti</h2>
          <p className="text-wa-gray text-sm max-w-[400px] leading-relaxed px-4">
             Ailenizle her zaman bağlantıda kalın. <br/> Telefon numaranız olmadan güvenle mesajlaşın.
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
  ).filter(m => m.text.toLowerCase().includes(msgSearchQuery.toLowerCase()));

  const commonEmojis = ['❤️', '👍', '😂', '😮', '😢', '🙏'];

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl overflow-hidden shadow-sm">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium text-sm md:text-base">{activeChat.name}</div>
            <div className="text-[11px] md:text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-green font-medium italic">yazıyor...</span>
              ) : (
                activeChat.isGroup
                  ? initialGroupSubtitle(users)
                  : (activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 text-wa-gray items-center">
          <div className="hidden md:flex gap-6 mr-2">
             <Video size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
             <Phone size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
          </div>
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto hidden md:block"></div>
          <Search
            size={20}
            className={`cursor-pointer transition-colors ${showSearch ? 'text-wa-green' : 'hover:text-gray-600'}`}
            onClick={() => setShowSearch(!showSearch)}
          />
          <MoreVertical size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
        </div>
      </div>

      {/* In-chat Search Bar */}
      {showSearch && (
        <div className="bg-white p-2 z-20 border-b border-wa-border flex gap-2 animate-in slide-in-from-top duration-200">
           <input
             type="text"
             autoFocus
             placeholder="Mesajlarda ara..."
             className="flex-1 bg-wa-bg rounded px-4 py-1.5 outline-none text-sm"
             value={msgSearchQuery}
             onChange={(e) => setMsgSearchQuery(e.target.value)}
           />
           <button onClick={() => { setShowSearch(false); setMsgSearchQuery(''); }} className="text-wa-teal text-sm font-bold px-2">KAPAT</button>
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 z-10 space-y-1 relative">
        {chatMessages.map((msg, idx) => {
          const isMe = msg.senderId === currentUser?.id;
          const showSenderName = activeChat.isGroup && !isMe && (idx === 0 || chatMessages[idx-1].senderId !== msg.senderId);
          const sender = users.find(u => u.id === msg.senderId);

          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'} mb-1`}>
              <div
                className={`p-1.5 md:p-2 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative group ${
                  isMe
                    ? 'bg-wa-outgoing rounded-tr-none'
                    : 'bg-wa-incoming rounded-tl-none'
                }`}
                onMouseEnter={() => !msg.deleted && setActiveMenuId(msg.id)}
                onMouseLeave={() => setActiveMenuId(null)}
              >
                {showSenderName && (
                  <div className={`text-[12px] font-bold mb-1 ${getSenderColor(msg.senderId)}`}>
                    {sender?.name}
                  </div>
                )}

                <div className="flex items-start gap-2">
                  <p className={`text-[14.5px] leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-gray-500' : 'pr-12'}`}>
                    {msg.text}
                  </p>

                  {!msg.deleted && activeMenuId === msg.id && (
                    <div className="absolute right-1 top-1 md:right-2 md:top-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="relative">
                        <ChevronDown size={18} className="text-wa-gray cursor-pointer" onClick={(e) => {
                          e.stopPropagation();
                          if (confirm('Mesajı silmek istiyor musunuz?')) deleteMessage(msg.id);
                        }} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-end gap-1 mt-1">
                   <span className="text-[10px] text-wa-gray leading-none">
                    {format(msg.timestamp, 'HH:mm', { locale: tr })}
                  </span>
                  {isMe && !msg.deleted && (
                    <span className={`text-[14px] leading-none ${msg.status === 'read' ? 'text-blue-400 font-bold' : 'text-wa-gray'}`}>
                      {msg.status === 'read' ? '✓✓' : '✓'}
                    </span>
                  )}
                </div>

                {/* Reactions UI */}
                {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                   <div className="absolute -bottom-3 left-1 flex gap-0.5 z-10 bg-white border border-gray-100 rounded-full px-1 shadow-sm">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <span key={emoji} className="text-[10px]">
                          {emoji}
                        </span>
                      ))}
                   </div>
                )}

                {/* Reaction Picker on Hover */}
                {!msg.deleted && activeMenuId === msg.id && (
                  <div className="absolute -top-8 left-0 flex gap-1 bg-white p-1 rounded-full shadow-lg border border-wa-border z-30 animate-in fade-in zoom-in duration-100">
                    {commonEmojis.map(emoji => (
                      <button
                        key={emoji}
                        onClick={() => reactToMessage(msg.id, emoji)}
                        className="hover:scale-125 transition-transform px-0.5"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm mb-1">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-wa-gray/40 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-wa-gray/40 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-wa-gray/40 rounded-full animate-bounce [animation-delay:0.4s]"></div>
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

function initialGroupSubtitle(users: User[]) {
  const members = users.filter(u => !u.isGroup).map(u => u.name.split(' ')[0]).join(', ');
  return members.length > 30 ? members.substring(0, 27) + '...' : members;
}

function getSenderColor(userId: string) {
  const colors = ['text-red-500', 'text-blue-500', 'text-green-600', 'text-orange-500', 'text-purple-500', 'text-pink-500'];
  const index = (parseInt(userId) || 0) % colors.length;
  return colors[index];
}
