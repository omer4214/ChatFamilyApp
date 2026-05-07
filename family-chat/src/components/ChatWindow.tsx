'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, X, Smile, Trash2, MicOff, VideoOff, PhoneOff } from 'lucide-react';
import { useChat } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday, isSameDay } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, deleteMessage, addReaction, users } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showSearch, setShowSearch] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [contextMenu, setContextMenu] = useState<{ x: number, y: number, messageId: string } | null>(null);
  const [isCalling, setIsCalling] = useState<'audio' | 'video' | null>(null);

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

  const chatMessages = messages.filter((m) => m.chatId === activeChat.id);

  const filteredMessages = chatMessages.filter(m =>
    m.text.toLowerCase().includes(chatSearchQuery.toLowerCase())
  );

  const renderDateSeparator = (date: Date) => {
    let label = format(date, 'd MMMM yyyy', { locale: tr });
    if (isToday(date)) label = 'BUGÜN';
    else if (isYesterday(date)) label = 'DÜN';

    return (
      <div className="flex justify-center my-4">
        <div className="bg-white px-3 py-1.5 rounded-lg shadow-sm text-xs text-wa-gray uppercase tracking-wider">
          {label}
        </div>
      </div>
    );
  };

  const handleContextMenu = (e: React.MouseEvent, messageId: string) => {
      e.preventDefault();
      setContextMenu({ x: e.clientX, y: e.clientY, messageId });
  };

  const getChatStatus = () => {
    if (activeChat.isGroup) return 'grup üyeleri: Siz, Annem, Babam...';
    const otherUser = users.find(u => u.id === activeChat.id);
    return otherUser?.online ? 'çevrimiçi' : 'son görülme bugün 14:30';
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#efeae2] relative overflow-hidden">
      {/* Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{ backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")' }}
      ></div>

      {/* Call Overlay */}
      {isCalling && (
          <div className="absolute inset-0 z-50 bg-[#0b141a] flex flex-col items-center justify-center text-white animate-in zoom-in duration-300">
              <div className="text-center">
                  <div className="w-32 h-32 bg-gray-500 rounded-full flex items-center justify-center text-6xl mb-6 mx-auto animate-pulse">
                      {activeChat.avatar}
                  </div>
                  <h2 className="text-2xl font-medium mb-2">{activeChat.name}</h2>
                  <p className="text-wa-gray animate-pulse">ARANIYOR...</p>
              </div>

              <div className="absolute bottom-20 flex gap-8">
                  <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
                      <MicOff />
                  </div>
                  <div className="w-14 h-14 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
                      <VideoOff />
                  </div>
                  <div
                    className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-red-600 transition-colors"
                    onClick={() => setIsCalling(null)}
                  >
                      <PhoneOff />
                  </div>
              </div>
          </div>
      )}

      {/* Header */}
      <div className="h-[60px] bg-wa-sidebar-header flex items-center justify-between px-4 z-20 shrink-0 border-b border-wa-border/50">
        <div className="flex items-center">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl overflow-hidden">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping === activeChat.id || (activeChat.isGroup && isTyping) ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                getChatStatus()
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray items-center">
          <Video size={20} className="cursor-pointer" onClick={() => setIsCalling('video')} />
          <Phone size={20} className="cursor-pointer" onClick={() => setIsCalling('audio')} />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" onClick={() => setShowSearch(!showSearch)} />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* In-chat Search Bar */}
      {showSearch && (
          <div className="bg-white p-2 z-20 shadow-md flex items-center gap-2">
              <Search size={18} className="text-wa-gray ml-2" />
              <input
                type="text"
                placeholder="Mesajlarda ara..."
                className="flex-1 outline-none text-sm py-1"
                value={chatSearchQuery}
                onChange={(e) => setChatSearchQuery(e.target.value)}
                autoFocus
              />
              <X size={18} className="text-wa-gray cursor-pointer mr-2" onClick={() => { setShowSearch(false); setChatSearchQuery(''); }} />
          </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 z-10 space-y-1">
        {filteredMessages.map((msg, index) => {
          const isMe = msg.senderId === currentUser?.id;
          const showDateSeparator = index === 0 || !isSameDay(msg.timestamp, filteredMessages[index - 1].timestamp);

          return (
            <React.Fragment key={msg.id}>
              {showDateSeparator && renderDateSeparator(msg.timestamp)}
              <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div
                  onContextMenu={(e) => handleContextMenu(e, msg.id)}
                  className={`p-2 rounded-lg shadow-sm max-w-[70%] relative mb-1 group ${
                    isMe
                      ? 'bg-wa-outgoing rounded-tr-none'
                      : 'bg-wa-incoming rounded-tl-none'
                  }`}
                >
                  {!isMe && activeChat.isGroup && (
                      <div className="text-xs font-bold text-wa-teal-dark mb-0.5">{msg.senderName}</div>
                  )}
                  <p className="text-[14.5px] pr-12 leading-relaxed whitespace-pre-wrap">{msg.text}</p>

                  {/* Reactions */}
                  {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className="flex gap-0.5 mt-1">
                          {Object.entries(msg.reactions).map(([emoji, users]) => (
                              <div key={emoji} className="bg-white rounded-full px-1 py-0.5 text-[10px] shadow-sm border border-gray-100">
                                  {emoji} {users.length > 1 ? users.length : ''}
                              </div>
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

      {/* Context Menu */}
      {contextMenu && (
          <div
            className="fixed bg-white shadow-lg rounded-lg py-2 z-50 border border-wa-border"
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
              <div className="flex gap-2 px-4 py-2 border-b border-wa-border mb-1">
                  {['❤️', '👍', '😂', '😮', '😢', '🙏'].map(emoji => (
                      <span
                        key={emoji}
                        className="cursor-pointer hover:scale-125 transition-transform"
                        onClick={() => { addReaction(contextMenu.messageId, emoji); setContextMenu(null); }}
                      >
                          {emoji}
                      </span>
                  ))}
              </div>
              <button
                className="w-full text-left px-4 py-2 hover:bg-wa-bg flex items-center gap-3 text-red-500"
                onClick={() => { deleteMessage(contextMenu.messageId); setContextMenu(null); }}
              >
                  <Trash2 size={16} /> Mesajı Sil
              </button>
          </div>
      )}

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}
