'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type User = {
  id: string;
  name: string;
  avatar: string;
  online: boolean;
  isGroup?: boolean;
  members?: string[];
};

export type Reaction = {
  emoji: string;
  userId: string;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
  reactions?: Reaction[];
  isDeleted?: boolean;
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
  addReaction: (messageId: string, emoji: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isTyping: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const initialUsers: User[] = [
  { id: 'group1', name: 'Bizim Aile 👨‍👩‍👧‍👦', avatar: '🏠', online: true, isGroup: true, members: ['1', '2', '3', '4', 'me'] },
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
}

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChat, setActiveChat] = useState<User | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedUser = localStorage.getItem('family_chat_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          // Use setTimeout to avoid synchronous setState in useEffect lint error
          setTimeout(() => setCurrentUser(user), 0);
        } catch (e) {
          console.error('Failed to parse user', e);
        }
      }

      const savedMessages = localStorage.getItem('family_chat_messages');
      if (savedMessages) {
        try {
          const parsed: RawMessage[] = JSON.parse(savedMessages);
          const mapped = parsed.map((m) => ({ ...m, timestamp: new Date(m.timestamp) }));
          setTimeout(() => setMessages(mapped), 0);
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

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text,
      timestamp: new Date(),
      status: 'sent',
      reactions: [],
    };

    setMessages((prev) => [...prev, newMessage]);

    // Mock reply from family member (only for 1-to-1 or if it's the group)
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
            reactions: [],
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 3000);
      }, 1000);
    } else {
      // Mock reply in group chat
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setIsTyping(false);
          const randomMemberId = activeChat.members?.filter(id => id !== currentUser.id)[0] || '1';
          const replyMessage: Message = {
            id: (Date.now() + 1).toString(),
            senderId: randomMemberId,
            receiverId: activeChat.id,
            text: `Harika! Görüşürüz o zaman.`,
            timestamp: new Date(),
            status: 'read',
            reactions: [],
          };
          setMessages((prev) => [...prev, replyMessage]);
        }, 2000);
      }, 1500);
    }
  };

  const deleteMessage = (messageId: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId ? { ...msg, text: 'Bu mesaj silindi', isDeleted: true } : msg
      )
    );
  };

  const addReaction = (messageId: string, emoji: string) => {
    if (!currentUser) return;
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === messageId) {
          const existingReactions = msg.reactions || [];
          const userReactionIndex = existingReactions.findIndex(r => r.userId === currentUser.id);

          let newReactions;
          if (userReactionIndex > -1) {
            if (existingReactions[userReactionIndex].emoji === emoji) {
              // Remove reaction if same emoji
              newReactions = existingReactions.filter((_, i) => i !== userReactionIndex);
            } else {
              // Update reaction if different emoji
              newReactions = [...existingReactions];
              newReactions[userReactionIndex] = { emoji, userId: currentUser.id };
            }
          } else {
            // Add new reaction
            newReactions = [...existingReactions, { emoji, userId: currentUser.id }];
          }
          return { ...msg, reactions: newReactions };
        }
        return msg;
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
