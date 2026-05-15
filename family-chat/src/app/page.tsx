'use client';

import { ChatProvider, useChat } from '@/context/ChatContext';
import Sidebar from '@/components/Sidebar';
import ChatWindow from '@/components/ChatWindow';
import Login from '@/components/Login';
import StatusView from '@/components/StatusView';
import ProfileView from '@/components/ProfileView';
import { MessageSquare, CircleDashed, UserCircle, Settings, LogOut } from 'lucide-react';

function MainApp() {
  const { currentUser, setCurrentUser, view, setView } = useChat();

  if (!currentUser) {
    return <Login />;
  }

  const handleLogout = () => {
    localStorage.removeItem('family_chat_user');
    setCurrentUser(null);
  };

  return (
    <div className="flex h-screen bg-wa-bg md:p-4 lg:p-6 xl:p-8">
      <div className="flex w-full h-full shadow-2xl overflow-hidden bg-white rounded-sm">
        {/* Navigation Tray */}
        <div className="w-[60px] bg-wa-sidebar-header border-r border-wa-border flex flex-col items-center py-4 justify-between shrink-0">
          <div className="flex flex-col gap-4 w-full items-center">
            <button
              onClick={() => setView('chats')}
              className={`p-2 rounded-full hover:bg-wa-border/30 transition-colors ${view === 'chats' ? 'bg-wa-border/50 text-wa-teal' : 'text-wa-gray'}`}
              title="Sohbetler"
            >
              <MessageSquare size={24} />
            </button>
            <button
              onClick={() => setView('status')}
              className={`p-2 rounded-full hover:bg-wa-border/30 transition-colors ${view === 'status' ? 'bg-wa-border/50 text-wa-teal' : 'text-wa-gray'}`}
              title="Durum"
            >
              <CircleDashed size={24} />
            </button>
            <button
              onClick={() => setView('profile')}
              className={`p-2 rounded-full hover:bg-wa-border/30 transition-colors ${view === 'profile' ? 'bg-wa-border/50 text-wa-teal' : 'text-wa-gray'}`}
              title="Profil"
            >
              <UserCircle size={24} />
            </button>
          </div>
          <div className="flex flex-col gap-4 w-full items-center">
             <button className="p-2 text-wa-gray hover:bg-wa-border/30 rounded-full transition-colors">
              <Settings size={24} />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 text-wa-gray hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
              title="Çıkış Yap"
            >
              <LogOut size={24} />
            </button>
          </div>
        </div>

        {/* Sidebar Area */}
        <div className="w-[30%] min-w-[350px] border-r border-wa-border flex flex-col h-full bg-white overflow-hidden">
          {view === 'chats' && <Sidebar />}
          {view === 'status' && <StatusView />}
          {view === 'profile' && <ProfileView />}
        </div>

        {/* Main Content Area */}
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
