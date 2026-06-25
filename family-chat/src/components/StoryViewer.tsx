'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';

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

  const handleNext = () => {
    if (currentIndex < statuses.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  const currentStatus = statuses[currentIndex];

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        {statuses.map((_, index) => (
          <div key={index} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-50"
              style={{
                width: `${index === currentIndex ? progress : index < currentIndex ? 100 : 0}%`,
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div className="text-white">
            <p className="font-medium">{user.name}</p>
            <p className="text-xs opacity-70">
              {new Date(currentStatus.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="text-white hover:opacity-70 transition-opacity">
          <X size={28} />
        </button>
      </div>

      {/* Content */}
      <div
        className="w-full h-full flex items-center justify-center p-8 text-center"
        style={{ backgroundColor: currentStatus.backgroundColor }}
      >
        <h2 className="text-white text-3xl md:text-5xl font-bold leading-tight break-words max-w-2xl">
          {currentStatus.text}
        </h2>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-0 flex">
        <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev}></div>
        <div className="w-2/3 h-full cursor-pointer" onClick={handleNext}></div>
      </div>

      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors hidden md:block"
      >
        <ChevronLeft size={48} />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors hidden md:block"
      >
        <ChevronRight size={48} />
      </button>
    </div>
  );
}
