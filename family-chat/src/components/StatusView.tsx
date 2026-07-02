'use client';

import React, { useState, useEffect } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Type, Send } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd', '#667781', '#111b21'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColorIndex, setBgColorIndex] = useState(0);
  const [viewingStatus, setViewingStatus] = useState<{ userId: string; statusIndex: number } | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, BG_COLORS[bgColorIndex]);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  const userStatuses = (userId: string) => statuses.filter(s => s.userId === userId);

  return (
    <div className="flex flex-col h-full bg-white relative">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30">
        {/* My Status */}
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer" onClick={() => {
          const myStatuses = userStatuses(currentUser?.id || '');
          if (myStatuses.length > 0) setViewingStatus({ userId: currentUser!.id, statusIndex: 0 });
          else setIsAddingStatus(true);
        }}>
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${userStatuses(currentUser?.id || '').length > 0 ? 'border-2 border-wa-green p-0.5' : ''}`}>
               <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center">
                  {currentUser?.avatar}
               </div>
            </div>
            {userStatuses(currentUser?.id || '').length === 0 && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div className="flex-1">
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {userStatuses(currentUser?.id || '').length > 0
                ? 'Durum güncellemesi eklendi'
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {users.filter(u => u.id !== currentUser?.id).map((user) => {
            const updates = userStatuses(user.id);
            if (updates.length === 0 && !user.isGroup) return (
              <div key={user.id} className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50 opacity-60">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl grayscale">
                  {user.avatar}
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">Henüz güncelleme yok</p>
                </div>
              </div>
            );
            if (updates.length === 0) return null;

            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => setViewingStatus({ userId: user.id, statusIndex: 0 })}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {formatDistanceToNow(updates[updates.length - 1].timestamp, { addSuffix: true, locale: tr })}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3 z-10">
        <div
          className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-wa-bg transition-colors"
          onClick={() => setIsAddingStatus(true)}
        >
          <Type size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>

      {/* Add Status Overlay */}
      {isAddingStatus && (
        <div
          className="absolute inset-0 z-40 flex flex-col transition-all duration-300"
          style={{ backgroundColor: BG_COLORS[bgColorIndex] }}
        >
          <div className="p-4 flex justify-between text-white">
            <X className="cursor-pointer" onClick={() => setIsAddingStatus(false)} />
            <div className="flex gap-4">
               <Type className="cursor-pointer" onClick={() => setBgColorIndex((prev) => (prev + 1) % BG_COLORS.length)} />
            </div>
          </div>
          <div className="flex-1 flex items-center justify-center p-8">
            <textarea
              autoFocus
              className="bg-transparent text-white text-3xl text-center outline-none w-full resize-none placeholder:text-white/50"
              placeholder="Bir durum yazın"
              value={statusText}
              onChange={(e) => setStatusText(e.target.value)}
            />
          </div>
          <div className="p-4 flex justify-end">
            <button
              className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${statusText.trim() ? 'bg-wa-teal text-white scale-100' : 'bg-gray-400 text-gray-200 scale-0'}`}
              onClick={handleAddStatus}
              disabled={!statusText.trim()}
            >
              <Send size={24} />
            </button>
          </div>
        </div>
      )}

      {/* Story Viewer Overlay */}
      {viewingStatus && (
        <StoryViewer
          userId={viewingStatus.userId}
          initialIndex={viewingStatus.statusIndex}
          onClose={() => setViewingStatus(null)}
        />
      )}
    </div>
  );
}

function StoryViewer({ userId, initialIndex, onClose }: { userId: string, initialIndex: number, onClose: () => void }) {
  const { users, currentUser, statuses } = useChat();
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [progress, setProgress] = useState(0);

  const userUpdates = statuses.filter(s => s.userId === userId);
  const user = userId === currentUser?.id ? currentUser : users.find(u => u.id === userId);
  const currentUpdate = userUpdates[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < userUpdates.length - 1) {
            setCurrentIndex(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total (100 * 50ms)

    return () => clearInterval(timer);
  }, [currentIndex, userUpdates.length, onClose]);

  if (!currentUpdate || !user) return null;

  return (
    <div className="absolute inset-0 z-50 flex flex-col text-white" style={{ backgroundColor: currentUpdate.backgroundColor }}>
      {/* Progress Bars */}
      <div className="flex gap-1 p-2">
        {userUpdates.map((_, i) => (
          <div key={i} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{ width: i < currentIndex ? '100%' : i === currentIndex ? `${progress}%` : '0%' }}
            />
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs opacity-70">
              {formatDistanceToNow(currentUpdate.timestamp, { addSuffix: true, locale: tr })}
            </p>
          </div>
        </div>
        <X className="cursor-pointer" onClick={onClose} />
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <p className="text-3xl text-center break-words">{currentUpdate.text}</p>
      </div>
    </div>
  );
}
