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

  const currentStatus = statuses[currentIndex];

  useEffect(() => {
    const duration = 5000; // 5 seconds per story
    const interval = 50; // update every 50ms
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < statuses.length - 1) {
            setCurrentIndex((curr) => curr + 1);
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

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < statuses.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
      <div className="w-full max-w-[500px] h-full relative flex flex-col shadow-2xl" style={{ backgroundColor: currentStatus.bgColor }}>
        {/* Progress Bars */}
        <div className="absolute top-4 left-0 right-0 flex gap-1 px-4 z-20">
          {statuses.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-50 ease-linear"
                style={{
                  width: idx < currentIndex ? '100%' : idx === currentIndex ? `${progress}%` : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-0 right-0 px-4 flex items-center justify-between z-20 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl">
              {user.avatar}
            </div>
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-xs opacity-80">Bugün</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-8 text-center text-white">
           <p className="text-3xl font-medium leading-relaxed drop-shadow-md">
             {currentStatus.text}
           </p>
        </div>

        {/* Navigation Areas */}
        <div className="absolute inset-0 flex">
          <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev}></div>
          <div className="w-1/3 h-full cursor-pointer" onClick={onClose}></div>
          <div className="w-1/3 h-full cursor-pointer" onClick={handleNext}></div>
        </div>

        {/* Navigation Buttons (Desktop only) */}
        <button
          onClick={handlePrev}
          className="hidden md:flex absolute left-[-80px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full items-center justify-center text-white transition-colors"
        >
          <ChevronLeft size={32} />
        </button>
        <button
          onClick={handleNext}
          className="hidden md:flex absolute right-[-80px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full items-center justify-center text-white transition-colors"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}
