'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

interface StoryViewerProps {
  statuses: StatusUpdate[];
  user: User;
  onClose: () => void;
}

export default function StoryViewer({ statuses, user, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000; // 5 seconds per story
    const interval = 50; // Update every 50ms
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < statuses.length - 1) {
            setCurrentIndex(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, statuses.length, onClose]);

  const currentStatus = statuses[currentIndex];

  const nextStory = () => {
    if (currentIndex < statuses.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const prevStory = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  return (
    <div className="fixed inset-0 z-[150] bg-black flex items-center justify-center">
      <div
        className="w-full max-w-[500px] h-full md:h-[90vh] relative flex flex-col items-center justify-center text-white overflow-hidden md:rounded-xl"
        style={{ backgroundColor: currentStatus.backgroundColor }}
      >
        {/* Progress Bars */}
        <div className="absolute top-4 left-0 w-full px-2 flex gap-1 z-20">
          {statuses.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-50"
                style={{
                  width: idx < currentIndex ? '100%' : idx === currentIndex ? `${progress}%` : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-0 w-full px-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-2xl">
              {user.avatar}
            </div>
            <div>
              <p className="font-medium leading-none">{user.name}</p>
              <p className="text-xs opacity-70 mt-1">
                {formatDistanceToNow(new Date(currentStatus.timestamp), { addSuffix: true, locale: tr })}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors" aria-label="Kapat">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="px-10 text-center text-3xl font-bold leading-tight">
          {currentStatus.text}
        </div>

        {/* Navigation Overlays */}
        <div className="absolute inset-0 flex">
          <div className="flex-1 cursor-pointer" onClick={prevStory}></div>
          <div className="flex-1 cursor-pointer" onClick={nextStory}></div>
        </div>

        <button
          className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 rounded-full hover:bg-black/40 hidden md:block"
          onClick={prevStory}
          aria-label="Önceki"
        >
          <ChevronLeft size={32} />
        </button>
        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 rounded-full hover:bg-black/40 hidden md:block"
          onClick={nextStory}
          aria-label="Sonraki"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}
