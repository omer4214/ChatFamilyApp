'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import StatusView from '@/components/StatusView';
import ProfileView from '@/components/ProfileView';
import Login from '@/components/Login';

function MainApp() {
  const { currentUser, view } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  const renderView = () => {
    switch (view) {
      case 'status':
        return <StatusView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <ChatWindow />;
    }
  };

  return (
    <div className="flex h-screen bg-wa-bg p-0 md:p-4 lg:py-8 lg:px-[5%] xl:px-[10%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white">
        <Sidebar />
        {renderView()}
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
