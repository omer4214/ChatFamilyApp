'use client';

import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';

interface StoryViewerProps {
  stories: StatusUpdate[];
  user: User;
  onClose: () => void;
}

export default function StoryViewer({ stories, user, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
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
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [currentIndex, stories.length, onClose]);

  const currentStory = stories[currentIndex];

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center animate-in fade-in duration-300">
      <div className="w-full max-w-[450px] h-full relative flex flex-col items-center justify-center p-4">
        {/* Progress Bars */}
        <div className="absolute top-4 left-0 w-full px-4 flex gap-1 z-20">
          {stories.map((_, idx) => (
            <div key={idx} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all duration-100 ease-linear"
                style={{
                  width: idx === currentIndex ? `${progress}%` : idx < currentIndex ? '100%' : '0%'
                }}
              ></div>
            </div>
          ))}
        </div>

        {/* Header */}
        <div className="absolute top-8 left-0 w-full px-4 flex items-center justify-between z-20">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xl">
               {user.avatar}
             </div>
             <div className="text-white">
                <p className="font-medium">{user.name}</p>
                <p className="text-xs opacity-70">Bugün 10:45</p>
             </div>
          </div>
          <button onClick={onClose} className="text-white hover:opacity-70">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div
          className="w-full h-full flex items-center justify-center p-12 text-center text-3xl font-medium text-white transition-all duration-300"
          style={{ backgroundColor: currentStory.backgroundColor }}
        >
          {currentStory.text}
        </div>
      </div>
    </div>
  );
}
