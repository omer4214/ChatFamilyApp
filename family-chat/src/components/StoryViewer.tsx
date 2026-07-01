'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';

interface StoryViewerProps {
  status: StatusUpdate;
  user: User;
  onClose: () => void;
  onNext?: () => void;
}

export default function StoryViewer({ status, user, onClose, onNext }: StoryViewerProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000; // 5 seconds
    const intervalTime = 50;
    const increment = (intervalTime / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          onNext?.() || onClose();
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [status, onClose, onNext]);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black">
      <div className={`w-full h-full max-w-[500px] relative flex flex-col items-center justify-center p-8 transition-colors duration-500`} style={{ backgroundColor: status.backgroundColor }}>
        {/* Progress Bar Container */}
        <div className="absolute top-4 left-4 right-4 flex gap-1 z-20">
          <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-75 ease-linear"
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
             <div className="text-white">
                <p className="font-medium">{user.name}</p>
                <p className="text-xs opacity-70">şimdi</p>
             </div>
          </div>
          <X className="text-white cursor-pointer" onClick={onClose} />
        </div>

        {/* Content */}
        <div className="text-white text-3xl md:text-5xl text-center font-medium px-4 break-words max-w-full">
           {status.text}
        </div>
      </div>
    </div>
  );
}
