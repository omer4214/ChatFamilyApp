'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
};

export type Chat = {
  id: string;
  name: string;
  avatar: string;
  type: 'private' | 'group';
  participants: string[]; // User IDs
};

export type Message = {
  id: string;
  senderId: string;
  chatId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: Record<string, string[]>; // emoji -> list of user ids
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
  reactToMessage: (messageId: string, emoji: string) => void;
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

const initialChats: Chat[] = [
  { id: 'g1', name: 'Canım Ailem 🏠', avatar: '👨‍👩‍👧‍👦', type: 'group', participants: ['1', '2', '3', '4', 'me'] },
  { id: '1', name: 'Annem ❤️', avatar: '👩', type: 'private', participants: ['1', 'me'] },
  { id: '2', name: 'Babam', avatar: '👨', type: 'private', participants: ['2', 'me'] },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', type: 'private', participants: ['3', 'me'] },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', type: 'private', participants: ['4', 'me'] },
];

interface RawMessage {
  id: string;
  senderId: string;
  chatId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: Record<string, string[]>;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      const savedMessages = localStorage.getItem('family_chat_messages');

      // Use setTimeout to avoid synchronous state updates in useEffect
      setTimeout(() => {
        if (savedUser) {
          try {
            const user = JSON.parse(savedUser);
            setCurrentUser(user);
          } catch (e) {
            console.error('Failed to parse user', e);
          }
        }

        if (savedMessages) {
          try {
            const parsed: RawMessage[] = JSON.parse(savedMessages);
            setMessages(parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) })));
          } catch (e) {
            console.error('Failed to parse messages', e);
          }
        }
      }, 0);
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
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member or group
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        let senderId = activeChat.id;
        let replyText = `Tamamdır canım, öpüyorum.`;

        if (activeChat.type === 'group') {
          // Randomly pick a family member from group (excluding me)
          const members = activeChat.participants.filter(id => id !== currentUser.id);
          senderId = members[Math.floor(Math.random() * members.length)];
          const senderName = initialUsers.find(u => u.id === senderId)?.name.split(' ')[0] || 'Biri';
          replyText = `${senderName}: Harika fikir!`;
        }

        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          senderId,
          chatId: activeChat.id,
          text: replyText,
          timestamp: new Date(),
          status: 'read',
        };
        setMessages((prev) => [...prev, replyMessage]);
      }, 2000);
    }, 1000);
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
          const users = [...(reactions[emoji] || [])];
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
        chats: initialChats,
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
