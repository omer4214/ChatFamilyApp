'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Group = {
  id: string;
  name: string;
  avatar: string;
  memberIds: string[];
};

export type Message = {
  id: string;
  senderId: string;
  receiverId?: string;
  groupId?: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: Record<string, string>; // userId -> emoji
};

interface ChatContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  groups: Group[];
  activeChat: User | Group | null;
  setActiveChat: (chat: User | Group | null) => void;
  messages: Message[];
  sendMessage: (text: string) => void;
  deleteMessage: (messageId: string) => void;
  reactToMessage: (messageId: string, emoji: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
  { id: '1', name: 'Annem ❤️', avatar: '👩', online: true },
  { id: '2', name: 'Babam', avatar: '👨', online: false },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', online: true },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', online: false },
];

const initialGroups: Group[] = [
  {
    id: 'group1',
    name: 'Canım Ailem 🏠',
    avatar: '👨‍👩‍👧‍👦',
    memberIds: ['1', '2', '3', '4', 'me'],
  },
];

interface RawMessage {
  id: string;
  senderId: string;
  receiverId?: string;
  groupId?: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: Record<string, string>;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | Group | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [groups] = useState<Group[]>(initialGroups);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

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
          setTimeout(() => setMessages(parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }))), 0);
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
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

    const isGroup = 'memberIds' in activeChat;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: isGroup ? undefined : (activeChat as User).id,
      groupId: isGroup ? (activeChat as Group).id : undefined,
      text,
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);

        let senderId = '';
        let replyText = 'Tamamdır canım, öpüyorum.';

        if (isGroup) {
          const members = (activeChat as Group).memberIds.filter(id => id !== 'me');
          senderId = members[Math.floor(Math.random() * members.length)];
          const senderName = initialUsers.find(u => u.id === senderId)?.name.split(' ')[0] || 'Biri';
          replyText = `${senderName}: ${replyText}`;
        } else {
          senderId = (activeChat as User).id;
        }

        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          senderId,
          receiverId: isGroup ? undefined : currentUser.id,
          groupId: isGroup ? (activeChat as Group).id : undefined,
          text: replyText,
          timestamp: new Date(),
          status: 'read',
        };
        setMessages((prev) => [...prev, replyMessage]);
      }, 3000);
    }, 1000);
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, deleted: true, text: 'Bu mesaj silindi' } : m))
    );
  };

  const reactToMessage = (messageId: string, emoji: string | null) => {
    if (!currentUser) return;
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id === messageId) {
          const reactions = { ...m.reactions };
          if (emoji) {
            reactions[currentUser.id] = emoji;
          } else {
            delete reactions[currentUser.id];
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
        groups,
        activeChat,
        setActiveChat,
        messages,
        sendMessage,
        deleteMessage,
        reactToMessage,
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
