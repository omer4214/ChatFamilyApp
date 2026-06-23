'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';
import { format } from 'date-fns';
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
    const interval = setInterval(() => {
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
        return prev + 1;
      });
    }, 50); // 5 seconds total for each story (50ms * 100)

    return () => clearInterval(interval);
  }, [currentIndex, statuses.length, onClose]);

  const currentStatus = statuses[currentIndex];

  const handlePrev = () => {
    if (currentIndex > 0) {
      setProgress(0);
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < statuses.length - 1) {
      setProgress(0);
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Progress Bars */}
      <div className="flex gap-1 p-2 absolute top-0 left-0 right-0 z-10">
        {statuses.map((_, index) => (
          <div key={index} className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{
                width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%',
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-6 text-white z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-white/70">
              {format(currentStatus.timestamp, 'HH:mm', { locale: tr })}
            </p>
          </div>
        </div>
        <button onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      {/* Content */}
      <div
        className="flex-1 flex items-center justify-center p-8 text-center text-white"
        style={{ backgroundColor: currentStatus.backgroundColor }}
      >
        <h2 className="text-3xl font-bold max-w-lg leading-tight break-words">
          {currentStatus.text}
        </h2>
      </div>

      {/* Navigation Areas */}
      <div className="absolute inset-y-0 left-0 w-1/4" onClick={handlePrev}></div>
      <div className="absolute inset-y-0 right-0 w-1/4" onClick={handleNext}></div>
    </div>
  );
}
