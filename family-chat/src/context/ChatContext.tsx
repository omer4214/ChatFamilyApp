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
  deleted?: boolean;
  reactions?: { [emoji: string]: string[] }; // emoji -> userIds[]
  image?: string; // base64 image data
};

export type StatusUpdate = {
  id: string;
  userId: string;
  text: string;
  backgroundColor: string;
  timestamp: Date;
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
  statuses: StatusUpdate[];
  addStatus: (text: string, backgroundColor: string) => void;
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
  image?: string;
}

interface RawStatus {
  id: string;
  userId: string;
  text: string;
  backgroundColor: string;
  timestamp: string;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [view, setView] = useState<ViewType>('chats');
  const [statuses, setStatuses] = useState<StatusUpdate[]>([]);
  const [callType, setCallType] = useState<'voice' | 'video' | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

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
          const messagesWithDates = parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
          setMessages(messagesWithDates);
        } catch (e) {
          console.error('Failed to parse messages', e);
        }
      }

      const savedStatus = localStorage.getItem('family_chat_status');
      if (savedStatus) {
        try {
          const parsed: RawStatus[] = JSON.parse(savedStatus);
          const statusWithDates = parsed.map((s) => ({ ...s, timestamp: new Date(s.timestamp) }));
          setStatuses(statusWithDates);
        } catch (e) {
          console.error('Failed to parse status', e);
        }
      }

      setIsHydrated(true);
    }
  }, []);

  // Save messages to localStorage (only after hydration to prevent overwriting with empty array)
  useEffect(() => {
    if (isHydrated) {
      // NOTE: localStorage has size limits (typically 5-10MB).
      // Storing many base64-encoded images may exceed this capacity.
      localStorage.setItem('family_chat_messages', JSON.stringify(messages));
    }
  }, [messages, isHydrated]);

  // Save statuses to localStorage
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('family_chat_status', JSON.stringify(statuses));
    }
  }, [statuses, isHydrated]);

  // Save user to localStorage
  useEffect(() => {
    if (isHydrated && currentUser) {
      localStorage.setItem('family_chat_user', JSON.stringify(currentUser));
    }
  }, [currentUser, isHydrated]);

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
            text: image ? `Güzel resim!` : `Harika!`,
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
            text: image ? `Harika görünüyor!` : `Tamamdır canım, öpüyorum.`,
            timestamp: new Date(),
            status: 'read',
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 3000);
      }, 1000);
    }
  };

  const addStatus = (text: string, backgroundColor: string) => {
    if (!currentUser) return;
    const newStatus: StatusUpdate = {
      id: Date.now().toString(),
      userId: currentUser.id,
      text,
      backgroundColor,
      timestamp: new Date(),
    };
    setStatuses((prev) => [...prev, newStatus]);
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, deleted: true, text: 'Bu mesaj silindi', image: undefined } : m))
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
        statuses,
        addStatus,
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
