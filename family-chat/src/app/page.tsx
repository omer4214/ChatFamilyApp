'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';

function MainApp() {
  const { currentUser, activeChat } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg md:p-4 md:py-8 lg:px-[5%] xl:px-[10%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white md:rounded-sm">
        <div className={`${activeChat ? 'hidden md:flex' : 'flex'} w-full md:w-[30%] md:min-w-[350px] h-full`}>
           <Sidebar />
        </div>
        <div className={`${activeChat ? 'flex' : 'hidden md:flex'} flex-1 h-full`}>
           <ChatWindow />
        </div>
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
