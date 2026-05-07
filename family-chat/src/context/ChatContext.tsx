'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  status?: string;
};

export type Chat = {
  id: string;
  name: string;
  avatar: string;
  isGroup: boolean;
  participants: string[];
  unreadCount: number;
};

export type Message = {
  id: string;
  senderId: string;
  chatId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  senderName?: string;
  reactions?: { [emoji: string]: string[] };
};

interface ChatContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  chats: Chat[];
  activeChat: Chat | null;
  setActiveChat: (chat: Chat | null) => void;
  messages: Message[];
  sendMessage: (text: string) => void;
  deleteMessage: (messageId: string) => void;
  addReaction: (messageId: string, emoji: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isTyping: string | null;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
  { id: '1', name: 'Annem ❤️', avatar: '👩', online: true, status: 'Müsait' },
  { id: '2', name: 'Babam', avatar: '👨', online: false, status: 'İşteyim' },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', online: true, status: 'Okulda' },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', online: false, status: 'Uykuda' },
];

const initialChats: Chat[] = [
  { id: 'group1', name: 'Aile Grubu 🏠', avatar: '👨‍👩‍👧‍👦', isGroup: true, participants: ['1', '2', '3', '4', 'me'], unreadCount: 2 },
  { id: '1', name: 'Annem ❤️', avatar: '👩', isGroup: false, participants: ['1', 'me'], unreadCount: 0 },
  { id: '2', name: 'Babam', avatar: '👨', isGroup: false, participants: ['2', 'me'], unreadCount: 0 },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', isGroup: false, participants: ['3', 'me'], unreadCount: 0 },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', isGroup: false, participants: ['4', 'me'], unreadCount: 0 },
];

interface RawMessage {
  id: string;
  senderId: string;
  chatId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  senderName?: string;
  reactions?: { [emoji: string]: string[] };
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setCurrentUser(user);
        } catch (e) {
          console.error('Failed to parse user', e);
        }
      }

      const savedMessages = localStorage.getItem('family_chat_messages');
      if (savedMessages) {
        try {
          const parsed: RawMessage[] = JSON.parse(savedMessages);
          setMessages(parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })));
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      } else {
        // Initial messages if none saved
        const defaultMessages: Message[] = [
           { id: 'm1', senderId: '1', chatId: 'group1', text: 'Akşam yemekte ne var?', timestamp: new Date(Date.now() - 3600000), status: 'read', senderName: 'Annem ❤️' },
           { id: 'm2', senderId: '2', chatId: 'group1', text: 'Ben geç geleceğim, beklemeyin.', timestamp: new Date(Date.now() - 1800000), status: 'read', senderName: 'Babam' },
        ];
        setMessages(defaultMessages);
      }
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('family_chat_messages', JSON.stringify(messages));
    }
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!currentUser || !activeChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      chatId: activeChat.id,
      text,
      timestamp: new Date(),
      status: 'sent',
      senderName: currentUser.name
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock replies
    if (!activeChat.isGroup) {
      setTimeout(() => {
        setIsTyping(activeChat.id);
        setTimeout(() => {
          setIsTyping(null);
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: activeChat.id,
            chatId: activeChat.id,
            text: `Tamamdır canım, öpüyorum.`,
            timestamp: new Date(),
            status: 'read',
            senderName: activeChat.name
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 3000);
      }, 1000);
    } else {
        // Group chat mock reply from Mom
        setTimeout(() => {
            setIsTyping('1');
            setTimeout(() => {
                setIsTyping(null);
                const replyMessage: Message = {
                    id: (Date.now() + 2).toString(),
                    senderId: '1',
                    chatId: 'group1',
                    text: `Harika! Görüşürüz.`,
                    timestamp: new Date(),
                    status: 'read',
                    senderName: 'Annem ❤️'
                };
                setMessages((prev) => [...prev, replyMessage]);
            }, 2000);
        }, 1500);
    }
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) => prev.filter(m => m.id !== messageId));
  };

  const addReaction = (messageId: string, emoji: string) => {
    setMessages((prev) => prev.map(m => {
        if (m.id === messageId) {
            const reactions = { ...(m.reactions || {}) };
            const users = [...(reactions[emoji] || [])];
            if (!users.includes(currentUser?.id || '')) {
                users.push(currentUser?.id || '');
            }
            reactions[emoji] = users;
            return { ...m, reactions };
        }
        return m;
    }));
  };

  return (
    <ChatContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users: initialUsers,
        chats: initialChats,
        activeChat,
        setActiveChat,
        messages,
        sendMessage,
        deleteMessage,
        addReaction,
        searchQuery,
        setSearchQuery,
        isTyping,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
