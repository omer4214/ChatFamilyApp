'use client';

import { useState } from 'react';
import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';
import Settings from '@/components/Settings';

function MainApp() {
  const { currentUser } = useChat();
  const [showSettings, setShowSettings] = useState(false);

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg p-4 md:py-8 lg:px-[5%] xl:px-[10%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white border border-wa-border">
        {showSettings ? (
            <Settings onClose={() => setShowSettings(false)} />
        ) : (
            <Sidebar onShowSettings={() => setShowSettings(true)} />
        )}
        <ChatWindow />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ChatProvider>
      <MainApp />
    </ChatProvider>
  );
}
