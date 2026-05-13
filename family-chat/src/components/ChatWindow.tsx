'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X, ChevronDown, Trash2 } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, addReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [contextMenu, setContextMenu] = useState<{ id: string, x: number, y: number } | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const handleClickOutside = () => setContextMenu(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  if (!activeChat) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-wa-bg border-b-8 border-wa-green relative">
        <div className="text-center z-10 px-6">
          <div className="w-24 h-24 bg-wa-border/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-6xl">💬</span>
          </div>
          <h2 className="text-3xl font-light text-gray-700 mb-4">Web için Aile Sohbeti</h2>
          <p className="text-wa-gray text-sm max-w-md mx-auto leading-relaxed">
            Telefonunuzu bağlı tutmak zorunda kalmadan mesaj gönderin ve alın.<br />
            Ailenizle her an her yerden iletişimde kalın.
          </p>
        </div>
        <div className="absolute bottom-10 text-wa-gray/40 text-xs flex items-center gap-1">
           🔒 Uçtan uca şifrelenmiş
        </div>
      </div>
    );
  }

  const chatMessages = messages.filter(
    (m) =>
      (m.senderId === currentUser?.id && m.receiverId === activeChat.id) ||
      (m.senderId === activeChat.id && m.receiverId === currentUser?.id) ||
      (activeChat.isGroup && m.receiverId === activeChat.id)
  );

  const filteredMessages = chatSearchQuery
    ? chatMessages.filter(m => m.text.toLowerCase().includes(chatSearchQuery.toLowerCase()))
    : chatMessages;

  const handleContextMenu = (e: React.MouseEvent, msgId: string) => {
    e.preventDefault();
    setContextMenu({ id: msgId, x: e.clientX, y: e.clientY });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl shrink-0">
            {activeChat.avatar}
          </div>
          <div className="ml-3 overflow-hidden">
            <div className="font-medium truncate">{activeChat.name}</div>
            <div className="text-xs text-wa-gray truncate">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.isGroup
                  ? activeChat.members?.map(id => id === 'me' ? 'Siz' : users.find(u => u.id === id)?.name).join(', ')
                  : (activeChat.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
          <Phone size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search
            size={20}
            className={`cursor-pointer transition-colors ${showSearch ? 'text-wa-teal' : 'hover:text-gray-600'}`}
            onClick={() => setShowSearch(!showSearch)}
          />
          <MoreVertical size={20} className="cursor-pointer hover:text-gray-600 transition-colors" />
        </div>
      </div>

      {/* In-Chat Search Bar */}
      {showSearch && (
        <div className="bg-white p-2 z-20 flex items-center gap-2 border-b border-wa-border/30 animate-in slide-in-from-top duration-200">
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
          </div>
          <X size={20} className="text-wa-gray cursor-pointer" onClick={() => {setShowSearch(false); setChatSearchQuery('');}} />
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 z-10 space-y-1 custom-scrollbar">
        {filteredMessages.map((msg) => {
          const isMe = msg.senderId === currentUser?.id;
          const sender = users.find(u => u.id === msg.senderId);
          const showName = activeChat.isGroup && !isMe;

          return (
            <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                onContextMenu={(e) => handleContextMenu(e, msg.id)}
                className={`p-2 rounded-lg shadow-sm max-w-[85%] md:max-w-[70%] relative mb-1 group ${
                  isMe
                    ? 'bg-wa-outgoing rounded-tr-none'
                    : 'bg-wa-incoming rounded-tl-none'
                } ${msg.deleted ? 'opacity-70' : ''}`}
              >
                {showName && (
                  <div className="text-[12.5px] font-bold text-wa-teal mb-0.5 px-0.5">
                    {sender?.name}
                  </div>
                )}
                <p className={`text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap ${msg.deleted ? 'italic text-wa-gray' : ''}`}>
                  {msg.text}
                </p>

                {msg.reactions && msg.reactions.length > 0 && (
                  <div className="absolute -bottom-2 -left-1 flex bg-white rounded-full px-1 py-0.5 shadow-sm text-[10px] gap-0.5 border border-wa-border/30">
                    {msg.reactions.map((r, i) => <span key={i}>{r}</span>)}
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

                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                   <ChevronDown size={16} className="text-wa-gray" />
                </div>
              </div>
            </div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-wa-incoming p-3 rounded-lg rounded-tl-none shadow-sm mb-1">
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

      {/* Context Menu Mockup */}
      {contextMenu && (
        <div
          className="fixed bg-white shadow-xl rounded-md py-2 z-[100] border border-wa-border/50 min-w-[150px]"
          style={{ top: contextMenu.y, left: contextMenu.x }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-2 hover:bg-wa-bg cursor-pointer flex items-center gap-3 text-sm" onClick={() => { addReaction(contextMenu.id, '❤️'); setContextMenu(null); }}>
             <span>❤️</span> Kalp
          </div>
          <div className="px-4 py-2 hover:bg-wa-bg cursor-pointer flex items-center gap-3 text-sm" onClick={() => { addReaction(contextMenu.id, '👍'); setContextMenu(null); }}>
             <span>👍</span> Beğen
          </div>
          <div className="h-[1px] bg-wa-border/30 my-1"></div>
          <div className="px-4 py-2 hover:bg-wa-bg cursor-pointer flex items-center gap-3 text-sm text-red-500" onClick={() => { deleteMessage(contextMenu.id); setContextMenu(null); }}>
             <Trash2 size={16} /> Sil
          </div>
        </div>
      )}

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}
