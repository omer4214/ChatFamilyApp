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
  isGroup: true;
  members: string[];
};

export type Reaction = {
  userId: string;
  emoji: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  isGroup?: boolean;
  reactions?: Reaction[];
  deleted?: boolean;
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

const initialGroups: Group[] = [
  { id: 'g1', name: 'Aile Grubu 🏡', avatar: '👪', isGroup: true, members: ['1', '2', '3', '4', 'me'] },
];

interface RawMessage {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  isGroup?: boolean;
  reactions?: Reaction[];
  deleted?: boolean;
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | Group | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      const savedMessages = localStorage.getItem('family_chat_messages');

      // Use setTimeout to avoid synchronous state updates in useEffect which can trigger lint errors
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
    setTimeout(() => {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);

        let replySender = activeChat;
        if (isGroup) {
          // Pick a random family member from initialUsers
          const otherMembers = (activeChat as Group).members.filter(id => id !== 'me');
          const randomId = otherMembers[Math.floor(Math.random() * otherMembers.length)];
          replySender = initialUsers.find(u => u.id === randomId) || initialUsers[0];
        }

        const replies = [
          "Tamamdır canım, öpüyorum.",
          "Görüşürüz!",
          "Harika fikir 👍",
          "Tamam gelince haber ver.",
          "Tamamdır, sağ ol.",
          "🥰",
          "Çok güzel!",
        ];
        const randomReply = replies[Math.floor(Math.random() * replies.length)];

        const replyMessage: Message = {
          id: (Date.now() + 1).toString(),
          senderId: replySender.id,
          receiverId: activeChat.id,
          text: randomReply,
          timestamp: new Date(),
          status: 'read',
          isGroup: isGroup,
        };
        setMessages((prev) => [...prev, replyMessage]);
      }, 2000 + Math.random() * 2000);
    }, 1000);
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
        const reactions = m.reactions || [];
        const existingReactionIndex = reactions.findIndex((r) => r.userId === currentUser.id);

        let newReactions;
        if (existingReactionIndex > -1) {
          if (reactions[existingReactionIndex].emoji === emoji) {
            newReactions = reactions.filter((r) => r.userId !== currentUser.id);
          } else {
            newReactions = [...reactions];
            newReactions[existingReactionIndex] = { userId: currentUser.id, emoji };
          }
        } else {
          newReactions = [...reactions, { userId: currentUser.id, emoji }];
        }

        return { ...m, reactions: newReactions };
      })
    );
  };

  return (
    <ChatContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        users: initialUsers,
        groups: initialGroups,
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
