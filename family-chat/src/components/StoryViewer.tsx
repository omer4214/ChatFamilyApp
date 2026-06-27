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

  const currentStory = stories[currentIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < stories.length - 1) {
            setCurrentIndex((curr) => curr + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50); // 5 seconds per story

    return () => clearInterval(interval);
  }, [currentIndex, stories.length, onClose]);


  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setProgress(0);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setProgress(0);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center" onClick={onClose}>
      <div className="relative w-full max-w-[450px] h-full md:h-[90vh] bg-gray-900 overflow-hidden md:rounded-xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* Progress Bars */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{
                  width: index < currentIndex ? '100%' : index === currentIndex ? `${progress}%` : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-20 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-xl">
              {user.avatar}
            </div>
            <div>
              <p className="font-medium leading-none">{user.name}</p>
              <p className="text-xs text-white/70 mt-1">
                {formatDistanceToNow(currentStory.timestamp, { addSuffix: true, locale: tr })}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div
          className="flex-1 flex items-center justify-center p-8 text-center"
          style={{ backgroundColor: currentStory.color }}
        >
          <p className="text-white text-3xl font-medium leading-relaxed max-w-full break-words">
            {currentStory.text}
          </p>
        </div>

        {/* Navigation Areas */}
        <div className="absolute inset-y-0 left-0 w-1/4 z-10 cursor-pointer" onClick={handlePrev}></div>
        <div className="absolute inset-y-0 right-0 w-1/4 z-10 cursor-pointer" onClick={handleNext}></div>

        {/* Desktop Navigation Buttons */}
        <button
          onClick={handlePrev}
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors hidden md:block ${currentIndex === 0 ? 'invisible' : ''}`}
        >
          <ChevronLeft size={32} />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors hidden md:block"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
}
