'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { StatusUpdate, User } from '@/context/ChatContext';

interface StoryViewerProps {
  status: StatusUpdate[];
  user: User;
  onClose: () => void;
}

export default function StoryViewer({ status, user, onClose }: StoryViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          if (currentIndex < status.length - 1) {
            setCurrentIndex(currentIndex + 1);
            return 0;
          } else {
            onClose();
            return 100;
          }
        }
        return prev + 1;
      });
    }, 50); // 5 seconds total for each story

    return () => clearInterval(timer);
  }, [currentIndex, status.length, onClose]);

  const currentStatus = status[currentIndex];

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col">
      {/* Progress Bars */}
      <div className="flex gap-1 p-2">
        {status.map((_, index) => (
          <div key={index} className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100 ease-linear"
              style={{
                width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%'
              }}
            ></div>
          </div>
        ))}
      </div>

      {/* Header */}
      <div className="flex items-center justify-between p-4 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center text-xl">
            {user.avatar}
          </div>
          <div>
            <p className="font-medium">{user.name}</p>
            <p className="text-xs text-white/70">Bugün 14:00</p>
          </div>
        </div>
        <button onClick={onClose} aria-label="Kapat">
          <X size={28} />
        </button>
      </div>

      {/* Content */}
      <div
        className="flex-1 flex items-center justify-center p-8 text-center text-white text-3xl font-medium"
        style={{ backgroundColor: currentStatus.backgroundColor }}
      >
        {currentStatus.text}
      </div>

      {/* Navigation Areas */}
      <div className="absolute inset-0 flex">
        <div
          className="w-1/3 h-full cursor-pointer"
          onClick={() => {
            if (currentIndex > 0) {
              setCurrentIndex(currentIndex - 1);
              setProgress(0);
            }
          }}
        ></div>
        <div
          className="w-2/3 h-full cursor-pointer"
          onClick={() => {
            if (currentIndex < status.length - 1) {
              setCurrentIndex(currentIndex + 1);
              setProgress(0);
            } else {
              onClose();
            }
          }}
        ></div>
      </div>
    </div>
  );
}
