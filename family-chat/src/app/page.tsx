'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';
import StatusView from '@/components/StatusView';
import ProfileView from '@/components/ProfileView';
import { MessageSquare, CircleDashed, UserCircle, LogOut } from 'lucide-react';

function MainApp() {
  const { currentUser, activeView, setActiveView, setCurrentUser } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  return (
    <div className="flex h-screen bg-wa-bg p-0 md:p-4 md:py-8 lg:px-[5%] xl:px-[8%]">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white relative">
        {/* Navigation Tray */}
        <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 justify-between shrink-0">
          <div className="flex flex-col gap-6">
            <div
              className={`p-2 rounded-full cursor-pointer transition-colors ${activeView === 'chats' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
              onClick={() => setActiveView('chats')}
              title="Sohbetler"
            >
              <MessageSquare size={24} className={activeView === 'chats' ? 'text-wa-teal' : 'text-wa-gray'} />
            </div>
            <div
              className={`p-2 rounded-full cursor-pointer transition-colors ${activeView === 'status' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
              onClick={() => setActiveView('status')}
              title="Durum"
            >
              <CircleDashed size={24} className={activeView === 'status' ? 'text-wa-teal' : 'text-wa-gray'} />
            </div>
          </div>
          <div className="flex flex-col gap-6 items-center">
            <div
              className={`p-2 rounded-full cursor-pointer transition-colors ${activeView === 'profile' ? 'bg-wa-border' : 'hover:bg-wa-border/50'}`}
              onClick={() => setActiveView('profile')}
              title="Profil"
            >
              <UserCircle size={24} className={activeView === 'profile' ? 'text-wa-teal' : 'text-wa-gray'} />
            </div>
            <div
              className="p-2 rounded-full cursor-pointer hover:bg-red-50 transition-colors text-wa-gray hover:text-red-500"
              onClick={handleLogout}
              title="Çıkış Yap"
            >
              <LogOut size={24} />
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {activeView === 'chats' && (
            <>
              <Sidebar />
              <ChatWindow />
            </>
          )}
          {activeView === 'status' && <StatusView />}
          {activeView === 'profile' && <ProfileView />}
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
