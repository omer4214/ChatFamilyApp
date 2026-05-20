'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  isGroup?: boolean;
  about?: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: { [emoji: string]: string[] };
};

interface ChatContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  activeChat: User | null;
  setActiveChat: (user: User | null) => void;
  messages: Message[];
  sendMessage: (text: string) => void;
  deleteMessage: (messageId: string) => void;
  reactToMessage: (messageId: string, emoji: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isTyping: boolean;
  view: 'chats' | 'status' | 'profile';
  setView: (view: 'chats' | 'status' | 'profile') => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
  { id: 'group-1', name: 'Canım Ailem ❤️', avatar: '👨‍👩‍👧‍👦', online: true, isGroup: true, about: 'Aile her şeydir.' },
  { id: '1', name: 'Annem ❤️', avatar: '👩', online: true, about: 'Meşgul' },
  { id: '2', name: 'Babam', avatar: '👨', online: false, about: 'İş yerinde' },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', online: true, about: 'Oyun oynuyor' },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', online: false, about: 'Uykuda' },
];

interface RawMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: { [emoji: string]: string[] };
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<'chats' | 'status' | 'profile'>('chats');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          setTimeout(() => setCurrentUser(user), 0);
        } catch (e) {
          console.error('Failed to parse user', e);
        }
      }

      const savedMessages = localStorage.getItem('family_chat_messages');
      if (savedMessages) {
        try {
          const parsed: RawMessage[] = JSON.parse(savedMessages);
          setTimeout(() => {
            setMessages(parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })));
          }, 0);
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      }
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    // Small delay to ensure we don't save empty state immediately on mount if it's still loading
    const timer = setTimeout(() => {
      if (messages.length > 0) {
        localStorage.setItem('family_chat_messages', JSON.stringify(messages));
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!currentUser || !activeChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text,
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member (if not a group or simulated from group member)
    if (!activeChat.isGroup) {
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: activeChat.id,
            receiverId: currentUser.id,
            text: `Tamamdır canım, öpüyorum.`,
            timestamp: new Date(),
            status: 'read',
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 3000);
      }, 1000);
    } else {
      // Group mock reply
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const randomMember = initialUsers.filter(u => !u.isGroup)[Math.floor(Math.random() * (initialUsers.length - 1))];
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: randomMember.id,
            receiverId: activeChat.id,
            text: `${currentUser.name} harika fikir! 👍`,
            timestamp: new Date(),
            status: 'read',
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 2000);
      }, 1500);
    }
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId ? { ...m, text: 'Bu mesaj silindi', deleted: true } : m
      )
    );
  };

  const reactToMessage = (messageId: string, emoji: string) => {
    if (!currentUser) return;
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId) {
          const reactions = { ...(m.reactions || {}) };
          const users = reactions[emoji] || [];
          if (users.includes(currentUser.id)) {
            reactions[emoji] = users.filter((id) => id !== currentUser.id);
            if (reactions[emoji].length === 0) delete reactions[emoji];
          } else {
            reactions[emoji] = [...users, currentUser.id];
          }
          return { ...m, reactions };
        }
        return m;
      })
    );
  };

  return (
    <ChatContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users: initialUsers,
        activeChat,
        setActiveChat,
        messages,
        sendMessage,
        deleteMessage,
        reactToMessage,
        searchQuery,
        setSearchQuery,
        isTyping,
        view,
        setView,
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
