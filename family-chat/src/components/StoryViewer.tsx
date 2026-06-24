'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

interface StoryViewerProps {
  stories: StatusUpdate[];
  user: User;
  onClose: () => void;
}

export default function StoryViewer({ stories, user, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < stories.length - 1) {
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

    return () => clearInterval(interval);
  }, [currentIndex, stories.length, onClose]);

  const currentStory = stories[currentIndex];

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center text-white">
      {/* Progress Bars */}
      <div className="absolute top-4 left-0 right-0 px-2 flex gap-1 z-20">
        {stories.map((_, idx) => (
          <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{
                width: idx < currentIndex ? '100%' : idx === currentIndex ? `${progress}%` : '0%',
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-8 left-0 right-0 px-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs opacity-70">
              {formatDistanceToNow(currentStory.timestamp, { addSuffix: true, locale: tr })}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div
        className="w-full h-full flex items-center justify-center p-8 text-center"
        style={{ backgroundColor: currentStory.bgColor }}
      >
        <h2 className="text-3xl md:text-5xl font-bold break-words max-w-2xl px-4">
          {currentStory.text}
        </h2>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-0 w-1/4 z-10 cursor-pointer" onClick={() => currentIndex > 0 && (setCurrentIndex(currentIndex - 1), setProgress(0))}></div>
      <div className="absolute inset-y-0 right-0 w-1/4 z-10 cursor-pointer" onClick={() => currentIndex < stories.length - 1 ? (setCurrentIndex(currentIndex + 1), setProgress(0)) : onClose()}></div>

      <div className="absolute left-4 top-1/2 -translate-y-1/2 z-20 hidden md:block">
         <button
           className={`p-2 bg-black/20 rounded-full hover:bg-black/40 ${currentIndex === 0 ? 'opacity-0' : ''}`}
           onClick={() => currentIndex > 0 && (setCurrentIndex(currentIndex - 1), setProgress(0))}
         >
           <ChevronLeft size={32} />
         </button>
      </div>

      <div className="absolute right-4 top-1/2 -translate-y-1/2 z-20 hidden md:block">
         <button
           className="p-2 bg-black/20 rounded-full hover:bg-black/40"
           onClick={() => currentIndex < stories.length - 1 ? (setCurrentIndex(currentIndex + 1), setProgress(0)) : onClose()}
         >
           <ChevronRight size={32} />
         </button>
      </div>
    </div>
  );
}
