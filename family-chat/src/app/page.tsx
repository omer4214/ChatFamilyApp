'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';
import { ChevronLeft } from 'lucide-react';

function MainApp() {
  const { currentUser, setView, view } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg md:p-4 md:py-8 lg:px-[5%] xl:px-[10%] relative overflow-hidden">
      {/* Mobile Nav Overlay for Status/Profile */}
      {(view === 'status' || view === 'profile') && (
        <div
          className="absolute top-4 left-4 z-[60] bg-wa-teal p-2 rounded-full text-white shadow-lg md:hidden cursor-pointer"
          onClick={() => setView('chats')}
        >
          <ChevronLeft size={24} />
        </div>
      )}

      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white relative">
        <Sidebar />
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
