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
  image?: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  deleted?: boolean;
  reactions?: { [emoji: string]: string[] }; // emoji -> userIds[]
};

export type Status = {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text?: string;
  image?: string;
  timestamp: Date;
  color?: string;
};

export type ViewType = 'chats' | 'status' | 'profile';

interface ChatContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  activeChat: User | null;
  setActiveChat: (user: User | null) => void;
  messages: Message[];
  sendMessage: (text: string, image?: string) => void;
  deleteMessage: (messageId: string) => void;
  reactToMessage: (messageId: string, emoji: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isTyping: boolean;
  view: ViewType;
  setView: (view: ViewType) => void;
  statusUpdates: Status[];
  addStatus: (text: string, color: string) => void;
  deleteStatus: (statusId: string) => void;
  callType: 'voice' | 'video' | null;
  setCallType: (type: 'voice' | 'video' | null) => void;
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
  deleted?: boolean;
  reactions?: { [emoji: string]: string[] };
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [statusUpdates, setStatusUpdates] = useState<Status[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<ViewType>('chats');
  const [callType, setCallType] = useState<'voice' | 'video' | null>(null);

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
          const messagesWithDates = parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
          setTimeout(() => setMessages(messagesWithDates), 0);
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      }

      const savedStatus = localStorage.getItem('family_chat_status');
      if (savedStatus) {
        try {
          const parsed = JSON.parse(savedStatus);
          const statusWithDates = parsed.map((s: Status) => ({ ...s, timestamp: new Date(s.timestamp) }));
          setTimeout(() => setStatusUpdates(statusWithDates), 0);
        } catch (e) {
          console.error('Failed to parse status', e);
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

  // Save status to localStorage
  useEffect(() => {
    if (statusUpdates.length > 0) {
      localStorage.setItem('family_chat_status', JSON.stringify(statusUpdates));
    }
  }, [statusUpdates]);

  const sendMessage = (text: string, image?: string) => {
    if (!currentUser || !activeChat) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text,
      image,
      timestamp: new Date(),
      status: 'sent',
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member or group
    if (activeChat.isGroup) {
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const randomMember = initialUsers.filter(u => !u.isGroup)[Math.floor(Math.random() * (initialUsers.length - 1))];
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: randomMember.id,
            receiverId: activeChat.id,
            text: `Harika!`,
            timestamp: new Date(),
            status: 'read',
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 2000);
      }, 1000);
    } else {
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
    }
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, deleted: true, text: 'Bu mesaj silindi' } : m))
    );
  };

  const reactToMessage = (messageId: string, emoji: string) => {
    if (!currentUser) return;
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId) return m;
        const reactions = { ...(m.reactions || {}) };
        const userIds = [...(reactions[emoji] || [])];

        if (userIds.includes(currentUser.id)) {
          reactions[emoji] = userIds.filter((id) => id !== currentUser.id);
          if (reactions[emoji].length === 0) delete reactions[emoji];
        } else {
          reactions[emoji] = [...userIds, currentUser.id];
        }

        return { ...m, reactions };
      })
    );
  };

  const addStatus = (text: string, color: string) => {
    if (!currentUser) return;
    const newStatus: Status = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      text,
      color,
      timestamp: new Date(),
    };
    setStatusUpdates((prev) => [newStatus, ...prev]);
  };

  const deleteStatus = (statusId: string) => {
    setStatusUpdates((prev) => prev.filter((s) => s.id !== statusId));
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
        statusUpdates,
        addStatus,
        deleteStatus,
        callType,
        setCallType,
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
