'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  statusText?: string;
};

export type Group = {
  id: string;
  name: string;
  avatar: string;
  isGroup: true;
  members: string[]; // User IDs
};

export type ChatItem = User | Group;

export type Message = {
  id: string;
  senderId: string;
  receiverId: string; // User ID or Group ID
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  isGroup?: boolean;
  deleted?: boolean;
  reactions?: Record<string, string[]>; // emoji -> userIds[]
};

export type ViewType = 'chats' | 'status' | 'profile';

interface ChatContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  users: User[];
  groups: Group[];
  activeChat: ChatItem | null;
  setActiveChat: (chat: ChatItem | null) => void;
  messages: Message[];
  sendMessage: (text: string) => void;
  deleteMessage: (messageId: string) => void;
  reactToMessage: (messageId: string, emoji: string) => void;
  updateProfile: (name: string, avatar: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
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
  isGroup?: boolean;
  deleted?: boolean;
  reactions?: Record<string, string[]>;
}

const initialGroups: Group[] = [
  {
    id: 'group1',
    name: 'Aile Grubu 🏠',
    avatar: '👨‍👩‍👧‍👦',
    isGroup: true,
    members: ['1', '2', '3', '4', 'me'],
  },
];

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<ChatItem | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeView, setActiveView] = useState<ViewType>('chats');
  const [groups] = useState<Group[]>(initialGroups);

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
    if (messages.length > 0) {
      localStorage.setItem('family_chat_messages', JSON.stringify(messages));
    }
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!currentUser || !activeChat) return;

    const isGroup = 'isGroup' in activeChat;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text,
      timestamp: new Date(),
      status: 'sent',
      isGroup: isGroup,
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member
    if (!isGroup) {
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
      // Group reply
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const randomMember = initialUsers[Math.floor(Math.random() * initialUsers.length)];
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: randomMember.id,
            receiverId: activeChat.id,
            text: `Harika! 😊`,
            timestamp: new Date(),
            status: 'read',
            isGroup: true,
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 2000);
      }, 1000);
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
          const userIds = reactions[emoji] || [];
          if (userIds.includes(currentUser.id)) {
            reactions[emoji] = userIds.filter((id) => id !== currentUser.id);
            if (reactions[emoji].length === 0) delete reactions[emoji];
          } else {
            reactions[emoji] = [...userIds, currentUser.id];
          }
          return { ...m, reactions };
        }
        return m;
      })
    );
  };

  const updateProfile = (name: string, avatar: string) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, name, avatar };
    setCurrentUser(updatedUser);
    localStorage.setItem('family_chat_user', JSON.stringify(updatedUser));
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
        updateProfile,
        searchQuery,
        setSearchQuery,
        activeView,
        setActiveView,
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
