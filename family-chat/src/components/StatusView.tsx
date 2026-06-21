'use client';

import React, { useState, useEffect } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X, ChevronLeft } from 'lucide-react';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale';

const STATUS_COLORS = [
  '#075e54', '#128c7e', '#25d366', '#34b7f1', '#ece5dd',
  '#ff5252', '#ff4081', '#e040fb', '#7c4dff', '#536dfe',
  '#448aff', '#40c4ff', '#18ffff', '#64ffda', '#b2ff59'
];

export default function StatusView() {
  const { setView, users, currentUser, statuses, addStatus } = useChat();
  const [isCreating, setIsCreating] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [selectedColor, setSelectedColor] = useState(STATUS_COLORS[0]);
  const [viewingStatus, setViewingStatus] = useState<StatusUpdate[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Group statuses by user
  const otherUsersStatuses = users
    .filter(u => !u.isGroup)
    .map(user => ({
      user,
      userStatuses: statuses.filter(s => s.userId === user.id)
    }))
    .filter(item => item.userStatuses.length > 0);

  const myStatuses = statuses.filter(s => s.userId === currentUser?.id);

  const handleAddStatus = () => {
    if (statusText.trim()) {
      addStatus(statusText, selectedColor);
      setStatusText('');
      setIsCreating(false);
    }
  };

  const openStatusViewer = (statusList: StatusUpdate[]) => {
    setViewingStatus(statusList);
    setCurrentIndex(0);
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (viewingStatus) {
      timer = setTimeout(() => {
        if (currentIndex < viewingStatus.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else {
          setViewingStatus(null);
        }
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [viewingStatus, currentIndex]);

  if (isCreating) {
    return (
      <div
        className="flex flex-col h-full items-center justify-center p-8 transition-colors duration-500"
        style={{ backgroundColor: selectedColor }}
      >
        <button
          onClick={() => setIsCreating(false)}
          className="absolute top-6 left-6 text-white hover:bg-black/10 p-2 rounded-full"
        >
          <X size={24} />
        </button>

        <textarea
          autoFocus
          placeholder="Durumunuzu yazın..."
          className="bg-transparent border-none outline-none text-white text-3xl text-center w-full max-w-md resize-none placeholder:text-white/50"
          value={statusText}
          onChange={(e) => setStatusText(e.target.value)}
        />

        <div className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-6">
          <div className="flex gap-2 overflow-x-auto px-4 w-full justify-center">
            {STATUS_COLORS.map(color => (
              <button
                key={color}
                onClick={() => setSelectedColor(color)}
                className={`w-8 h-8 rounded-full border-2 shrink-0 ${selectedColor === color ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <button
            onClick={handleAddStatus}
            className="bg-wa-green text-white px-8 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform"
          >
            PAYLAŞ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white relative overflow-hidden">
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
          onClick={() => myStatuses.length > 0 ? openStatusViewer(myStatuses) : setIsCreating(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${myStatuses.length > 0 ? 'border-2 border-wa-green p-0.5' : 'opacity-50 bg-gray-200'}`}>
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
                ? format(myStatuses[0].timestamp, 'HH:mm', { locale: tr })
                : 'Durum güncellemesi eklemek için dokunun'
              }
            </p>
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">SON GÜNCELLEMELER</div>

        <div className="bg-white">
          {otherUsersStatuses.length > 0 ? (
            otherUsersStatuses.map(({ user, userStatuses }) => (
              <div
                key={user.id}
                className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50"
                onClick={() => openStatusViewer(userStatuses)}
              >
                <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                  <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                    {user.avatar}
                  </div>
                </div>
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-wa-gray">
                    {format(userStatuses[0].timestamp, 'HH:mm', { locale: tr })}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-wa-gray text-sm">
              Henüz güncel durum yok
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div
          onClick={() => setIsCreating(true)}
          className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer hover:bg-gray-200"
        >
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer hover:bg-wa-teal transition-colors">
          <Camera size={24} />
        </div>
      </div>

      {/* Status Viewer Overlay */}
      {viewingStatus && (
        <div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center text-white p-4"
          style={{ backgroundColor: viewingStatus[currentIndex].color }}
        >
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
            {viewingStatus.map((_, idx) => (
              <div key={idx} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                <div
            className={`h-full bg-white transition-all ease-linear ${
                    idx < currentIndex ? 'w-full' : idx === currentIndex ? 'animate-status-progress' : 'w-0'
                  }`}
                ></div>
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-10 left-4 right-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-2xl cursor-pointer"
                onClick={() => setViewingStatus(null)}
              >
                <ChevronLeft />
              </div>
              <div>
                <p className="font-bold">
                  {users.find(u => u.id === viewingStatus[currentIndex].userId)?.name || 'Ben'}
                </p>
                <p className="text-xs opacity-70">
                  {format(viewingStatus[currentIndex].timestamp, 'HH:mm', { locale: tr })}
                </p>
              </div>
            </div>
            <button onClick={() => setViewingStatus(null)} className="p-2 hover:bg-white/10 rounded-full">
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="text-center text-4xl font-medium max-w-lg px-4 leading-tight">
            {viewingStatus[currentIndex].text}
          </div>

          {/* Navigation Controls */}
          <div className="absolute inset-y-0 left-0 w-1/4 cursor-pointer" onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}></div>
          <div className="absolute inset-y-0 right-0 w-1/4 cursor-pointer" onClick={() => currentIndex < viewingStatus.length - 1 ? setCurrentIndex(currentIndex + 1) : setViewingStatus(null)}></div>
        </div>
      )}

    </div>
  );
}
