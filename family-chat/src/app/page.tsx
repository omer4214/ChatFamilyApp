'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';

function MainApp() {
  const { currentUser } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg md:p-4 md:py-8 lg:px-[5%] xl:px-[10%]">
      <div className="flex w-full h-full md:shadow-2xl overflow-hidden bg-white">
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
