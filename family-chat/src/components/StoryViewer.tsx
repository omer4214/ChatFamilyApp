'use client';

import React, { useState, useEffect } from 'react';
import { useChat, StatusUpdate } from '@/context/ChatContext';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

interface StoryViewerProps {
  status: StatusUpdate;
  onClose: () => void;
  onNext?: () => void;
  onPrev?: () => void;
}

export default function StoryViewer({ status, onClose, onNext, onPrev }: StoryViewerProps) {
  const { users } = useChat();
  const [progress, setProgress] = useState(0);
  const user = users.find((u) => u.id === status.userId) || { name: 'Kullanıcı', avatar: '👤' };

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          if (onNext) onNext();
          else onClose();
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [status, onNext, onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center text-white p-4"
      style={{ backgroundColor: status.bgColor }}
    >
      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
        <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-white transition-all duration-50 ease-linear"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* Header */}
      <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs opacity-70">
              {formatDistanceToNow(status.timestamp, { addSuffix: true, locale: tr })}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div className="max-w-lg w-full text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold leading-tight break-words">
          {status.text}
        </h2>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-0 w-1/4 flex items-center justify-start p-4 z-10" onClick={onPrev}>
        {onPrev && <button className="p-2 bg-black/10 rounded-full md:flex hidden"><ChevronLeft size={32} /></button>}
      </div>
      <div className="absolute inset-y-0 right-0 w-1/4 flex items-center justify-end p-4 z-10" onClick={onNext}>
        {onNext && <button className="p-2 bg-black/10 rounded-full md:flex hidden"><ChevronRight size={32} /></button>}
      </div>
    </div>
  );
}
