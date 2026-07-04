'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';

function MainApp() {
  const { currentUser, activeChat, view } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  return (
    <div className="flex h-screen bg-wa-bg md:p-4 lg:p-8 lg:px-[5%] xl:px-[10%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white">
        {/* On mobile, show sidebar only if no chat is active and view is chats, OR if view is not chats */}
        <Sidebar />
        {/* On mobile, show chat window only if a chat is active and view is chats */}
        {view === 'chats' && <ChatWindow />}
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
