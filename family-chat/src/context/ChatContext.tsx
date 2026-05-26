'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  isGroup?: boolean;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  reactions?: { [emoji: string]: string[] };
  deleted?: boolean;
};

type ViewType = 'chats' | 'status' | 'profile';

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
  view: ViewType;
  setView: (view: ViewType) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
  { id: 'group1', name: 'Aile Grubu 🏠', avatar: '👨‍👩‍👧‍👦', online: true, isGroup: true },
  { id: '1', name: 'Annem ❤️', avatar: '👩', online: true },
  { id: '2', name: 'Babam', avatar: '👨', online: false },
  { id: '3', name: 'Canım Kardeşim', avatar: '👧', online: true },
  { id: '4', name: 'Ablam', avatar: '👩‍🦰', online: false },
];

interface RawMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  reactions?: { [emoji: string]: string[] };
  deleted?: boolean;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<ViewType>('chats');

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          // Using setTimeout to avoid synchronous state update in effect
          setTimeout(() => setCurrentUser(user), 0);
        } catch (e) {
          console.error('Failed to parse user', e);
        }
      }

      const savedMessages = localStorage.getItem('family_chat_messages');
      if (savedMessages) {
        try {
          const parsed: RawMessage[] = JSON.parse(savedMessages);
          const formattedMessages: Message[] = parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
          setTimeout(() => setMessages(formattedMessages), 0);
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      }
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    // Only save if messages changed and we have a currentUser (to avoid overwriting with empty on initial load)
    if (messages.length > 0) {
      localStorage.setItem('family_chat_messages', JSON.stringify(messages));
    }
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

    // Mock reply from family member or group
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);

        let replySender = activeChat;
        if (activeChat.isGroup) {
          // Pick a random user from initialUsers (excluding the group itself)
          const otherUsers = initialUsers.filter(u => !u.isGroup);
          replySender = otherUsers[Math.floor(Math.random() * otherUsers.length)];
        }

        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          senderId: replySender.id,
          receiverId: activeChat.isGroup ? activeChat.id : currentUser.id,
          text: activeChat.isGroup ? `${currentUser.name}, harika!` : `Tamamdır canım, öpüyorum.`,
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
        if (m.id !== messageId) return m;
        const reactions = { ...(m.reactions || {}) };
        const usersInEmoji = reactions[emoji] || [];
        if (usersInEmoji.includes(currentUser.id)) {
          reactions[emoji] = usersInEmoji.filter((id) => id !== currentUser.id);
          if (reactions[emoji].length === 0) delete reactions[emoji];
        } else {
          reactions[emoji] = [...usersInEmoji, currentUser.id];
        }
        return { ...m, reactions };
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
