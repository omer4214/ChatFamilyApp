'use client';

import React, { useState } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, Palette, Send, X } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';
import StoryViewer from './StoryViewer';

const BG_COLORS = ['#075e54', '#128c7e', '#25d366', '#34b7f1', '#ff2e74', '#9141ac', '#f68b1e'];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [showAddStatus, setShowAddStatus] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [activeBg, setActiveBg] = useState(BG_COLORS[0]);
  const [viewingStatus, setViewingStatus] = useState<StatusUpdate | null>(null);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, activeBg);
      setStatusText('');
      setShowAddStatus(false);
    }
  };

  const changeBg = () => {
    const currentIndex = BG_COLORS.indexOf(activeBg);
    const nextIndex = (currentIndex + 1) % BG_COLORS.length;
    setActiveBg(BG_COLORS[nextIndex]);
  };

  if (viewingStatus) {
    return (
      <StoryViewer
        status={viewingStatus}
        onClose={() => setViewingStatus(null)}
      />
    );
  }

  if (showAddStatus) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 transition-colors duration-300"
        style={{ backgroundColor: activeBg }}
      >
        <button
          onClick={() => setShowAddStatus(false)}
          className="absolute top-6 left-6 text-white p-2 hover:bg-white/10 rounded-full"
        >
          <X size={28} />
        </button>

        <div className="absolute top-6 right-6 flex gap-4">
          <button
            onClick={changeBg}
            className="text-white p-2 hover:bg-white/10 rounded-full"
            title="Arka plan rengini değiştir"
          >
            <Palette size={28} />
          </button>
        </div>

        <textarea
          autoFocus
          placeholder="Durumunuzu yazın"
          className="bg-transparent text-white text-center text-3xl md:text-5xl font-medium outline-none w-full max-w-2xl px-4 resize-none placeholder:text-white/50"
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
          rows={3}
        />

        <button
          onClick={handleAddStatus}
          disabled={!statusText.trim()}
          className={`absolute bottom-10 right-10 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
            statusText.trim() ? 'bg-wa-green text-white scale-110' : 'bg-white/20 text-white/50 scale-100 cursor-not-allowed'
          }`}
        >
          <Send size={24} />
        </button>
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
        <div className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer group" onClick={() => {
          const myLastStatus = statuses.find(s => s.userId === currentUser?.id);
          if (myLastStatus) setViewingStatus(myLastStatus);
          else setShowAddStatus(true);
        }}>
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${statuses.some(s => s.userId === currentUser?.id) ? 'border-2 border-wa-green p-0.5' : ''}`}>
              {currentUser?.avatar}
            </div>
            {!statuses.some(s => s.userId === currentUser?.id) && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {statuses.some(s => s.userId === currentUser?.id)
                ? format(statuses.find(s => s.userId === currentUser?.id)!.timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'}
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status (Mocked + Actual) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => {
            const userStatuses = statuses.filter(s => s.userId === user.id);
            const hasStatus = userStatuses.length > 0;

            return (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => hasStatus && setViewingStatus(userStatuses[0])}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${hasStatus ? 'border-2 border-wa-green p-0.5' : 'bg-gray-200'}`}>
                  {user.avatar}
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {hasStatus
                      ? format(userStatuses[0].timestamp, 'HH:mm', { locale: tr })
                      : 'Bugün 10:45'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200 transition-colors"
          onClick={() => setShowAddStatus(true)}
        >
          <Palette size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
