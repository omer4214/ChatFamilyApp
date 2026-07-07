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
    const duration = 5000; // 5 seconds per story
    const interval = 50; // update every 50ms
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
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
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex, stories.length, onClose]);

  const currentStory = stories[currentIndex];

  const nextStory = () => {
    if (currentIndex < stories.length - 1) {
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
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Progress Bars */}
      <div className="flex gap-1 p-2 absolute top-0 left-0 right-0 z-10">
        {stories.map((_, index) => (
          <div key={index} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-50 ease-linear"
              style={{
                width: `${index === currentIndex ? progress : index < currentIndex ? 100 : 0}%`,
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between p-4 pt-8 text-white z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-white/70">
              {formatDistanceToNow(currentStory.timestamp, { addSuffix: true, locale: tr })}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <X size={24} />
        </button>
      </div>

      {/* Story Content */}
      <div
        className="flex-1 flex items-center justify-center p-8 text-center"
        style={{ backgroundColor: currentStory.backgroundColor }}
      >
        <h2 className="text-3xl md:text-5xl text-white font-medium leading-tight">
          {currentStory.text}
        </h2>
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-y-0 left-0 w-1/4 flex items-center justify-start p-4 z-20">
        <button onClick={prevStory} className="p-2 text-white/50 hover:text-white transition-colors">
          <ChevronLeft size={48} />
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 w-1/4 flex items-center justify-end p-4 z-20">
        <button onClick={nextStory} className="p-2 text-white/50 hover:text-white transition-colors">
          <ChevronRight size={48} />
        </button>
      </div>
    </div>
  );
}
