'use client';

import React from 'react';
import { CircleDashed, Users2, Settings, MessageSquareMore } from 'lucide-react';

export default function Navbar() {
  return (
    <div className="w-[64px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 gap-4 shrink-0">
      <div className="flex flex-col gap-2 w-full items-center">
        <div className="p-2 rounded-full hover:bg-wa-border/30 cursor-pointer text-wa-gray transition-colors relative">
           <MessageSquareMore size={24} className="text-gray-700" />
           <div className="absolute top-1 right-1 w-2 h-2 bg-wa-green rounded-full border-2 border-wa-sidebar-header"></div>
        </div>
        <div className="p-2 rounded-full hover:bg-wa-border/30 cursor-pointer text-wa-gray transition-colors">
           <CircleDashed size={24} />
        </div>
        <div className="p-2 rounded-full hover:bg-wa-border/30 cursor-pointer text-wa-gray transition-colors">
           <Users2 size={24} />
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-2 w-full items-center">
        <div className="p-2 rounded-full hover:bg-wa-border/30 cursor-pointer text-wa-gray transition-colors">
           <Settings size={24} />
        </div>
        <div className="w-8 h-8 rounded-full bg-wa-gray/20 flex items-center justify-center text-xs font-bold text-wa-gray cursor-pointer">
          BEN
        </div>
      </div>
    </div>
  );
}
