'use client';

import React, { useState, useMemo } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, Send, Palette } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

const BG_COLORS = [
  'bg-pink-500',
  'bg-purple-600',
  'bg-blue-500',
  'bg-green-600',
  'bg-yellow-600',
  'bg-red-500',
  'bg-gray-800',
  'bg-indigo-700'
];

export default function StatusView() {
  const { setView, users, currentUser, statusUpdates, addStatus } = useChat();
  const [isAddingStatus, setIsAddingStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [bgColorIndex, setBgColorIndex] = useState(0);
  const [viewingStatus, setViewingStatus] = useState<StatusUpdate[] | null>(null);
  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  const myStatuses = useMemo(() =>
    statusUpdates.filter(s => s.userId === currentUser?.id),
    [statusUpdates, currentUser]
  );

  const othersStatuses = useMemo(() => {
    const grouped: { [userId: string]: StatusUpdate[] } = {};
    statusUpdates.forEach(s => {
      if (s.userId !== currentUser?.id) {
        if (!grouped[s.userId]) grouped[s.userId] = [];
        grouped[s.userId].push(s);
      }
    });
    return grouped;
  }, [statusUpdates, currentUser]);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, BG_COLORS[bgColorIndex]);
      setStatusText('');
      setIsAddingStatus(false);
    }
  };

  const openStatusViewer = (statuses: StatusUpdate[]) => {
    setViewingStatus(statuses);
    setCurrentStatusIndex(0);

    // Auto-advance or close after 5 seconds per status
    // For simplicity in this mock, we'll just let the user click through or close
  };

  if (isAddingStatus) {
    return (
      <div className={`flex flex-col h-full ${BG_COLORS[bgColorIndex]} text-white p-6 relative`}>
        <div className="flex justify-between items-center">
          <X className="cursor-pointer" onClick={() => setIsAddingStatus(false)} />
          <div className="flex gap-6">
            <Palette
              className="cursor-pointer"
              onClick={() => setBgColorIndex((prev) => (prev + 1) % BG_COLORS.length)}
            />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <textarea
            autoFocus
            className="bg-transparent text-center text-3xl font-medium w-full outline-none placeholder:text-white/50 resize-none"
            placeholder="Bir durum yazın..."
            value={statusText}
            onChange={(e) => setStatusText(e.target.value)}
            maxLength={140}
          />
        </div>

        <div className="flex justify-end pb-4">
          <button
            onClick={handleAddStatus}
            className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white"
          >
            <Send size={24} />
          </button>
        </div>
      </div>
    );
  }

  if (viewingStatus) {
    const current = viewingStatus[currentStatusIndex];
    const user = users.find(u => u.id === current.userId) || currentUser;

    return (
      <div className={`absolute inset-0 z-[100] ${current.backgroundColor} flex flex-col p-4 text-white`}>
        {/* Progress Bar Mock */}
        <div className="flex gap-1 mb-4">
          {viewingStatus.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${i <= currentStatusIndex ? 'bg-white' : 'bg-white/30'}`}
            ></div>
          ))}
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ArrowLeft className="cursor-pointer" onClick={() => setViewingStatus(null)} />
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
              {user?.avatar}
            </div>
            <div>
              <p className="font-medium">{user?.name}</p>
              <p className="text-xs opacity-80">
                {formatDistanceToNow(current.timestamp, { addSuffix: true, locale: tr })}
              </p>
            </div>
          </div>
          <X className="cursor-pointer" onClick={() => setViewingStatus(null)} />
        </div>

        <div
          className="flex-1 flex items-center justify-center text-3xl font-medium text-center px-6 cursor-pointer"
          onClick={() => {
            if (currentStatusIndex < viewingStatus.length - 1) {
              setCurrentStatusIndex(prev => prev + 1);
            } else {
              setViewingStatus(null);
            }
          }}
        >
          {current.text}
        </div>
      </div>
    );
  }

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
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => myStatuses.length > 0 ? openStatusViewer(myStatuses) : setIsAddingStatus(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50'}`}>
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
                ? formatDistanceToNow(myStatuses[0].timestamp, { addSuffix: true, locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">SON GÜNCELLEMELER</div>

        {/* Others' Status */}
        <div className="bg-white">
          {Object.entries(othersStatuses).map(([userId, statuses]) => {
            const user = users.find(u => u.id === userId);
            if (!user) return null;
            return (
              <div
                key={userId}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => openStatusViewer(statuses)}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {formatDistanceToNow(statuses[0].timestamp, { addSuffix: true, locale: tr })}
                  </p>
                </div>
              </div>
            );
          })}

          {Object.keys(othersStatuses).length === 0 && (
            <div className="p-8 text-center text-wa-gray text-sm">
              Henüz bir durum güncellemesi yok.
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-100"
          onClick={() => setIsAddingStatus(true)}
        >
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-green-dark">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
