'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';
import StatusView from '@/components/StatusView';
import ProfileView from '@/components/ProfileView';
import { MessageSquare, CircleDashed, UserCircle2, Settings } from 'lucide-react';

function MainApp() {
  const { currentUser, view, setView } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg md:py-5 lg:px-[2%] xl:px-[5%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white">
        {/* Navigation Rail */}
        <div className="w-[60px] bg-wa-sidebar-header flex flex-col items-center py-4 shrink-0 border-r border-wa-border space-y-4">
          <div
            onClick={() => setView('chats')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'chats' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border'}`}
          >
            <MessageSquare size={24} />
          </div>
          <div
            onClick={() => setView('status')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'status' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border'}`}
          >
            <CircleDashed size={24} />
          </div>
          <div className="flex-1"></div>
          <div
            onClick={() => setView('profile')}
            className={`p-2 rounded-full cursor-pointer transition-colors ${view === 'profile' ? 'bg-wa-border text-wa-teal' : 'text-wa-gray hover:bg-wa-border'}`}
          >
            <UserCircle2 size={24} />
          </div>
          <div className="p-2 text-wa-gray cursor-pointer hover:bg-wa-border rounded-full">
            <Settings size={24} />
          </div>
        </div>

        {/* View Selection */}
        {view === 'chats' && <Sidebar />}
        {view === 'status' && <StatusView />}
        {view === 'profile' && <ProfileView />}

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
