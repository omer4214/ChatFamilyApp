'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate, User } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send, Palette } from 'lucide-react';
import StoryViewer from './StoryViewer';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#f44336', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAdding, setIsAdding] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColor, setBgColor] = useState(COLORS[0]);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, bgColor);
      setStatusText('');
      setIsAdding(false);
    }
  };

  const getStatusForUser = (userId: string) => {
    return statuses.filter(s => s.userId === userId).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  };

  const myStatuses = currentUser ? getStatusForUser(currentUser.id) : [];

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <button onClick={() => setView('chats')} aria-label="Geri">
            <ArrowLeft className="cursor-pointer" />
          </button>
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => myStatuses.length > 0 ? setViewingUser(currentUser) : setIsAdding(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200 opacity-50'}`}>
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                {currentUser?.avatar}
              </div>
            </div>
            {myStatuses.length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatuses.length > 0
                ? formatDistanceToNow(new Date(myStatuses[0].timestamp), { addSuffix: true, locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm uppercase tracking-wider">Güncellemeler</div>

        {/* Others' Status (In a real app these would come from other users) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
            const userStatuses = getStatusForUser(user.id);
            // Mocking some statuses for other users if they don't have any
            const hasStatus = userStatuses.length > 0 || user.id === '1'; // Mocking Mom having a status

            if (!hasStatus) return null;

            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => {
                  if (userStatuses.length > 0) {
                    setViewingUser(user);
                  } else {
                    // Mock status
                    setViewingUser(user);
                  }
                }}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">Bugün 10:45</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      {!isAdding && (
        <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
          <button
            onClick={() => setIsAdding(true)}
            className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200 transition-colors"
            aria-label="Metin Durumu"
          >
            <Palette size={20} />
          </button>
          <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
            <Camera size={24} />
          </div>
        </div>
      )}

      {/* Add Status Overlay */}
      {isAdding && (
        <div className="fixed inset-0 z-[100] flex flex-col" style={{ backgroundColor: bgColor }}>
          <div className="p-4 flex justify-between items-center text-white">
            <button onClick={() => setIsAdding(false)} aria-label="Kapat">
              <X size={28} />
            </button>
            <div className="flex gap-6">
              <button onClick={() => setBgColor(COLORS[(COLORS.indexOf(bgColor) + 1) % COLORS.length])} aria-label="Renk Değiştir">
                <Palette size={24} />
              </button>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center p-10">
            <textarea
              autoFocus
              placeholder="Durumunuzu yazın"
              className="bg-transparent text-white text-3xl font-bold text-center outline-none w-full placeholder:text-white/50 resize-none"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
              maxLength={700}
            />
          </div>

          <div className="p-6 flex justify-end">
             <button
                onClick={handleAddStatus}
                className="w-14 h-14 bg-wa-teal rounded-full flex items-center justify-center text-white shadow-xl"
                aria-label="Gönder"
              >
                <Send size={24} />
             </button>
          </div>
        </div>
      )}

      {/* Status Viewer Overlay */}
      {viewingUser && (
        <StoryViewer
          user={viewingUser}
          statuses={viewingUser.id === currentUser?.id ? myStatuses : [
            { id: 'mock', userId: viewingUser.id, text: 'Hayırlı Cumalar dilerim 🙏', backgroundColor: COLORS[0], timestamp: new Date() }
          ]}
          onClose={() => setViewingUser(null)}
        />
      )}
    </div>
  );
}
