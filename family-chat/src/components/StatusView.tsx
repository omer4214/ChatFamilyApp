'use client';

import React, { useState } from 'react';
import { useChat } from '@/context/ChatContext';
import { ArrowLeft, Camera, Plus, X } from 'lucide-react';

export default function StatusView() {
  const { setView, users, currentUser } = useChat();
  const [showAddStatus, setShowAddStatus] = useState(false);
  const [newStatusText, setNewStatusText] = useState('');
  const [myStatus, setMyStatus] = useState<{text: string, time: string} | null>(null);

  const handleAddStatus = () => {
    if (newStatusText.trim()) {
      setMyStatus({
        text: newStatusText,
        time: 'Şimdi'
      });
      setNewStatusText('');
      setShowAddStatus(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="h-[108px] bg-wa-teal-dark flex items-end p-4 text-white shrink-0">
        <div className="flex items-center gap-6 mb-2">
          <ArrowLeft className="cursor-pointer" onClick={() => setView('chats')} />
          <h1 className="text-xl font-medium">Durum</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto bg-wa-bg/30 relative">
        {/* Add Status Overlay */}
        {showAddStatus && (
          <div className="absolute inset-0 z-10 bg-wa-teal flex flex-col items-center justify-center p-8 text-white">
             <button onClick={() => setShowAddStatus(false)} className="absolute top-4 right-4">
                <X size={24} />
             </button>
             <textarea
               value={newStatusText}
               onChange={(e) => setNewStatusText(e.target.value)}
               placeholder="Bir durum yazın..."
               className="bg-transparent text-center text-3xl outline-none w-full resize-none placeholder:text-white/50"
               autoFocus
             />
             <button
               onClick={handleAddStatus}
               className="mt-8 bg-white text-wa-teal px-6 py-2 rounded-full font-bold shadow-lg"
             >
               PAYLAŞ
             </button>
          </div>
        )}

        {/* My Status */}
        <div
          className="bg-white p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer"
          onClick={() => setShowAddStatus(true)}
        >
          <div className="relative">
            <div className={`w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-2xl ${myStatus ? '' : 'opacity-50'}`}>
              {currentUser?.avatar}
            </div>
            {!myStatus && (
              <div className="absolute -bottom-1 -right-1 bg-wa-green rounded-full p-1 text-white border-2 border-white">
                <Plus size={14} strokeWidth={3} />
              </div>
            )}
          </div>
          <div>
            <p className="font-medium">Durumum</p>
            <p className="text-sm text-wa-gray">
              {myStatus ? myStatus.text : 'Durum güncellemesi eklemek için dokunun'}
            </p>
            {myStatus && <p className="text-xs text-wa-gray">{myStatus.time}</p>}
          </div>
        </div>

        <div className="p-4 text-wa-teal font-medium text-sm">GÜNCELLEMELER</div>

        {/* Others' Status (Mocked) */}
        <div className="bg-white">
          {users.filter(u => !u.isGroup && u.id !== currentUser?.id).map((user) => (
            <div key={user.id} className="p-3 flex items-center gap-4 hover:bg-wa-bg cursor-pointer border-b border-wa-bg/50">
              <div className="w-12 h-12 rounded-full border-2 border-wa-green p-0.5">
                <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-2xl">
                  {user.avatar}
                </div>
              </div>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-wa-gray">Bugün 10:45</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute bottom-6 right-6 flex flex-col gap-3">
        <div className="w-10 h-10 bg-wa-bg rounded-full shadow-lg flex items-center justify-center text-wa-gray cursor-pointer">
          <Plus size={20} />
        </div>
        <div className="w-14 h-14 bg-wa-green rounded-full shadow-lg flex items-center justify-center text-white cursor-pointer">
          <Camera size={24} />
        </div>
      </div>
    </div>
  );
}
