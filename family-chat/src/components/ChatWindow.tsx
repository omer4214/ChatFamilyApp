'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MoreVertical, Search, Phone, Video, ChevronDown, Trash2, X } from 'lucide-react';
import { useChat, Message } from '@/context/ChatContext';
import MessageInput from './MessageInput';
import { format, isToday, isYesterday } from 'date-fns';
import { tr } from 'date-fns/locale';

export default function ChatWindow() {
  const { activeChat, messages, currentUser, isTyping, users, deleteMessage, reactToMessage } = useChat();
  const [localSearch, setLocalSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [actionMenuId, setActionMenuId] = useState<string | null>(null);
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

  const chatMessages = messages.filter((m) => m.chatId === activeChat.id);

  const filteredMessages = localSearch
    ? chatMessages.filter(m => m.text.toLowerCase().includes(localSearch.toLowerCase()))
    : chatMessages;

  const groupMessagesByDate = (msgs: Message[]) => {
    const groups: { [key: string]: Message[] } = {};
    msgs.forEach((m) => {
      const dateKey = format(m.timestamp, 'yyyy-MM-dd');
      if (!groups[dateKey]) groups[dateKey] = [];
      groups[dateKey].push(m);
    });
    return groups;
  };

  const messageGroups = groupMessagesByDate(filteredMessages);

  const getDateLabel = (dateStr: string) => {
    const date = new Date(dateStr);
    if (isToday(date)) return 'BUGÜN';
    if (isYesterday(date)) return 'DÜN';
    return format(date, 'd MMMM yyyy', { locale: tr }).toUpperCase();
  };

  const reactions = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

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
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl">
            {activeChat.avatar}
          </div>
          <div className="ml-3">
            <div className="font-medium">{activeChat.name}</div>
            <div className="text-xs text-wa-gray">
              {isTyping ? (
                <span className="text-wa-green font-medium">yazıyor...</span>
              ) : (
                activeChat.type === 'group'
                  ? activeChat.participants.length + ' katılımcı'
                  : (users.find(u => u.id === activeChat.id)?.online ? 'çevrimiçi' : 'son görülme bugün 14:30')
              )}
            </div>
          </div>
        </div>
        <div className="flex gap-6 text-wa-gray">
          <Video size={20} className="cursor-pointer" />
          <Phone size={20} className="cursor-pointer" />
          <div className="w-[1px] h-5 bg-wa-border mx-1 my-auto"></div>
          <Search size={20} className="cursor-pointer" onClick={() => setShowSearch(!showSearch)} />
          <MoreVertical size={20} className="cursor-pointer" />
        </div>
      </div>

      {/* In-chat Search Bar */}
      {showSearch && (
        <div className="bg-white border-b border-wa-border p-2 z-20 flex items-center gap-2">
          <X size={20} className="text-wa-gray cursor-pointer" onClick={() => { setShowSearch(false); setLocalSearch(''); }} />
          <input
            type="text"
            placeholder="Mesajlarda ara"
            className="flex-1 bg-wa-bg rounded-lg px-3 py-1 outline-none text-sm"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            autoFocus
          />
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 md:px-16 z-10">
        {Object.keys(messageGroups).sort().map((dateStr) => (
          <div key={dateStr}>
            <div className="flex justify-center my-4">
              <span className="bg-white px-3 py-1.5 rounded-lg text-[12.5px] text-gray-500 shadow-sm uppercase">
                {getDateLabel(dateStr)}
              </span>
            </div>
            {messageGroups[dateStr].map((msg) => {
              const isMe = msg.senderId === currentUser?.id;
              const sender = users.find(u => u.id === msg.senderId);

              return (
                <div key={msg.id} className={`flex mb-2 ${isMe ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`p-1.5 px-2 rounded-lg shadow-sm max-w-[65%] relative group ${
                      isMe
                        ? 'bg-wa-outgoing rounded-tr-none'
                        : 'bg-wa-incoming rounded-tl-none'
                    }`}
                  >
                    {/* Action Arrow */}
                    {!msg.deleted && (
                      <div
                        className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-wa-gray"
                        onClick={() => setActionMenuId(actionMenuId === msg.id ? null : msg.id)}
                      >
                        <ChevronDown size={18} />
                      </div>
                    )}

                    {/* Sender Name for Groups */}
                    {activeChat.type === 'group' && !isMe && sender && (
                      <div className="text-xs font-bold mb-1" style={{ color: `hsl(${parseInt(sender.id) * 60}, 70%, 40%)` }}>
                        {sender.name}
                      </div>
                    )}

                    <p className={`text-[14.2px] pr-12 leading-tight whitespace-pre-wrap ${msg.deleted ? 'italic text-gray-400' : ''}`}>
                      {msg.text}
                    </p>

                    {/* Reactions */}
                    {msg.reactions && Object.keys(msg.reactions).length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {Object.entries(msg.reactions).map(([emoji, uids]) => (
                          <div key={emoji} className="bg-white rounded-full px-1.5 py-0.5 text-[12px] shadow-sm flex items-center gap-1 border border-wa-border/30">
                            {emoji} <span className="text-[10px] text-wa-gray">{uids.length}</span>
                          </div>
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

                    {/* Context Menu */}
                    {actionMenuId === msg.id && (
                      <div className="absolute right-0 top-8 bg-white shadow-xl rounded-md py-2 z-30 min-w-[120px] border border-wa-border">
                        <div className="flex gap-2 px-3 py-1.5 border-b border-wa-border/30 mb-1">
                          {reactions.map(r => (
                            <span
                              key={r}
                              className="cursor-pointer hover:scale-125 transition-transform text-lg"
                              onClick={() => { reactToMessage(msg.id, r); setActionMenuId(null); }}
                            >
                              {r}
                            </span>
                          ))}
                        </div>
                        {isMe && (
                          <button
                            className="w-full text-left px-4 py-2 text-sm hover:bg-wa-bg flex items-center gap-2 text-red-500"
                            onClick={() => { deleteMessage(msg.id); setActionMenuId(null); }}
                          >
                            <Trash2 size={16} /> Sil
                          </button>
                        )}
                        <button
                           className="w-full text-left px-4 py-2 text-sm hover:bg-wa-bg"
                           onClick={() => setActionMenuId(null)}
                        >
                          İptal
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start mb-4">
             <div className="bg-wa-incoming p-2 rounded-lg rounded-tl-none shadow-sm">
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
