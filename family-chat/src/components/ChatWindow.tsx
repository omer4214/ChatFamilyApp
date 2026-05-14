'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, reactToMessage, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);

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
    if ('isGroup' in activeChat) {
      return m.receiverId === activeChat.id && m.isGroup;
    } else {
      return (
        (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
        (m.senderId === activeChat.id && m.receiverId === currentUser?.id)
      );
    }
  }).filter(m => m.text.toLowerCase().includes(chatSearchQuery.toLowerCase()));

  const reactions = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative">
      {/* Background Pattern Mockup */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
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
                'isGroup' in activeChat
                  ? 'Gruptaki herkes çevrimiçi'
                  : (activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray items-center">
          {!showSearch ? (
            <>
              <Video size={20} className="cursor-pointer" />
              <Phone size={20} className="cursor-pointer" />
              <div className="w-[1px] h-5 bg-wa-border mx-1"></div>
              <Search size={20} className="cursor-pointer" onClick={() => setShowSearch(true)} />
              <MoreVertical size={20} className="cursor-pointer" />
            </>
          ) : (
            <div className="flex items-center bg-white rounded-lg px-2 py-1 border border-wa-border w-64 animate-in fade-in slide-in-from-right-4 duration-300">
               <input
                 type="text"
                 placeholder="Mesajlarda ara..."
                 className="bg-transparent outline-none text-sm w-full px-1"
                 value={chatSearchQuery}
                 onChange={(e) => setChatSearchQuery(e.target.value)}
                 autoFocus
               />
               <X size={16} className="cursor-pointer hover:text-red-500" onClick={() => { setShowSearch(false); setChatSearchQuery(''); }} />
            </div>
          )}
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 z-10 space-y-1 scrollbar-thin">
        {chatMessages.map((msg) => {
          const isMe = msg.senderId === currentUser?.id;
          const sender = users.find(u => u.id === msg.senderId);
          const isSelected = selectedMessageId === msg.id;

          return (
            <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} group mb-2`}>
              <div className="relative max-w-[75%]">
                {/* Reaction Popover */}
                {isSelected && !msg.deleted && (
                  <div className="absolute -top-12 left-0 right-0 bg-white shadow-xl rounded-full px-3 py-2 flex gap-2 z-30 animate-in fade-in zoom-in-75 duration-200 border border-wa-border mx-auto w-fit">
                    {reactions.map(emoji => (
                      <span
                        key={emoji}
                        className="cursor-pointer hover:scale-125 transition-transform text-xl"
                        onClick={() => { reactToMessage(msg.id, emoji); setSelectedMessageId(null); }}
                      >
                        {emoji}
                      </span>
                    ))}
                    <div className="w-[1px] h-6 bg-wa-border mx-1"></div>
                    <Trash2 size={18} className="text-red-500 cursor-pointer hover:scale-110 mt-0.5" onClick={() => { deleteMessage(msg.id); setSelectedMessageId(null); }} />
                  </div>
                )}

                <div
                  onClick={() => !msg.deleted && setSelectedMessageId(isSelected ? null : msg.id)}
                  className={`p-2 rounded-lg shadow-sm relative transition-all cursor-pointer ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  } ${msg.deleted ? 'italic text-wa-gray opacity-70' : ''} ${isSelected ? 'ring-2 ring-wa-teal' : ''}`}
                >
                  {!isMe && 'isGroup' in activeChat && !msg.deleted && (
                    <div className="text-[12px] font-bold text-wa-teal mb-0.5">{sender?.name}</div>
                  )}
                  <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">{msg.text}</p>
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
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                    <div className="absolute -bottom-3 left-1 flex gap-1 bg-white rounded-full px-1 shadow-sm border border-wa-border">
                      {Object.entries(msg.reactions).map(([emoji, userIds]) => (
                        <span key={emoji} className="text-[12px]" title={userIds.length.toString()}>{emoji}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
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
